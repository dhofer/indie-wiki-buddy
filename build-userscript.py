#!/usr/bin/env python3
"""
Build script for converting indie-wiki-buddy data to a userscript
"""

import json
import os
from pathlib import Path
import re

def load_sites_data():
    """Load all sites*.json files and combine them"""
    data_dir = Path("data")
    all_sites = {}

    # Find all sites*.json files
    for json_file in data_dir.glob("sites*.json"):
        # Extract language code from filename (e.g., sitesEN.json -> EN)
        lang_match = re.match(r'sites([A-Z]{2,3})\.json', json_file.name)
        if lang_match:
            lang = lang_match.group(1)
            try:
                with open(json_file, 'r', encoding='utf-8') as f:
                    sites = json.load(f)
                    all_sites[lang] = sites
                    print(f"Loaded {len(sites)} sites from {json_file.name}")
            except Exception as e:
                print(f"Error loading {json_file}: {e}")

    return all_sites

def build_origin_mapping(all_sites):
    """Build a highly efficient mapping with minimal redundancy"""
    origin_mapping = {}
    errors = []

    for lang, sites in all_sites.items():
        print(f"Processing {len(sites)} sites for language {lang}")

        for i, site in enumerate(sites):
            try:
                # Check required fields
                required_site_fields = ['id', 'destination_base_url', 'destination_platform',
                                      'destination_main_page', 'destination_search_path',
                                      'destination_content_path', 'origins']

                for field in required_site_fields:
                    if field not in site:
                        errors.append(f"Site {i} in {lang}: missing required field '{field}'")
                        continue

                # Process each origin
                for j, origin in enumerate(site['origins']):
                    # Check required origin fields
                    required_origin_fields = ['origin_base_url', 'origin_content_path', 'origin_main_page']

                    missing_fields = [field for field in required_origin_fields if field not in origin]
                    if missing_fields:
                        errors.append(f"Site {site['id']}, origin {j}: missing fields {missing_fields}")
                        continue

                    origin_url = origin['origin_base_url']

                    # Split into base domain and path
                    if '/' in origin_url:
                        base_domain, path = origin_url.split('/', 1)
                        path = '/' + path
                    else:
                        base_domain = origin_url
                        path = ''

                    # Initialize base domain entry if not exists
                    if base_domain not in origin_mapping:
                        origin_mapping[base_domain] = {
                            'base': {
                                'destination_platform': site['destination_platform'],
                                'destination_search_path': site['destination_search_path'],
                                'destination_content_path': site['destination_content_path'],
                                'origin_content_path': origin['origin_content_path'],
                            },
                            'variants': {},
                            'default': None
                        }

                    # Create minimal variant entry (only store what's different)
                    variant_data = {
                        'destination_base_url': site['destination_base_url'],
                        'destination_main_page': site['destination_main_page'],
                        'origin_main_page': origin['origin_main_page'],
                    }

                    # Only store fields that differ from base
                    base_data = origin_mapping[base_domain]['base']
                    if site['destination_platform'] != base_data['destination_platform']:
                        variant_data['destination_platform'] = site['destination_platform']
                    if site['destination_search_path'] != base_data['destination_search_path']:
                        variant_data['destination_search_path'] = site['destination_search_path']
                    if site['destination_content_path'] != base_data['destination_content_path']:
                        variant_data['destination_content_path'] = site['destination_content_path']
                    if origin['origin_content_path'] != base_data['origin_content_path']:
                        variant_data['origin_content_path'] = origin['origin_content_path']

                    if path:
                        origin_mapping[base_domain]['variants'][path] = variant_data
                    else:
                        origin_mapping[base_domain]['default'] = variant_data

            except Exception as e:
                errors.append(f"Error processing site {i} in {lang}: {e}")

    if errors:
        print(f"\n⚠️  Found {len(errors)} errors:")
        for error in errors[:10]:  # Show first 10 errors
            print(f"   {error}")
        if len(errors) > 10:
            print(f"   ... and {len(errors) - 10} more errors")
        print()

    return origin_mapping

def generate_match_patterns(origin_mapping):
    """Generate simplified @match patterns for major wiki farms"""
    domains = set()

    for base_domain in origin_mapping.keys():
        parts = base_domain.split('.')

        # Handle different domain patterns
        if len(parts) >= 3:
            # Check for patterns like xyz.wiki.fextralife.com
            if parts[-3] == 'wiki' and parts[-2] == 'fextralife':
                domains.add('wiki.fextralife.com')
            # Check for patterns like xyz.wikia.com
            elif parts[-2] == 'wikia':
                domains.add('wikia.com')
            # Check for patterns like xyz.fandom.com
            elif parts[-2] == 'fandom':
                domains.add('fandom.com')
            # For other 3+ part domains, use last 3 parts if middle part looks like a service
            elif parts[-2] in ['wiki', 'game', 'games']:
                domains.add('.'.join(parts[-3:]))
            else:
                # Default to last 2 parts
                domains.add('.'.join(parts[-2:]))
        elif len(parts) >= 2:
            # For 2-part domains, use both parts
            domains.add('.'.join(parts[-2:]))

    # Generate broad match patterns
    patterns = []
    for domain in sorted(domains):
        patterns.append(f"// @match        *://*.{domain}/*")

    return patterns

def build_userscript():
    """Main build function"""
    print("Loading sites data...")
    all_sites = load_sites_data()

    if not all_sites:
        print("❌ No sites data loaded!")
        return

    print("Building origin mapping...")
    origin_mapping = build_origin_mapping(all_sites)

    if not origin_mapping:
        print("❌ No origin mapping built!")
        return

    print("Generating match patterns...")
    match_patterns = generate_match_patterns(origin_mapping)

    print("Loading template...")
    template_file = 'indie-wiki-buddy.template.js'
    if not os.path.exists(template_file):
        print(f"❌ Template file {template_file} not found!")
        return

    with open(template_file, 'r', encoding='utf-8') as f:
        template = f.read()

    # Replace placeholders in template
    userscript = template.replace(
        '/* SITES_DATA_PLACEHOLDER */',
        'const SITES_DATA = ' + json.dumps(origin_mapping, indent=2) + ';'
    )

    userscript = userscript.replace(
        '/* MATCH_PATTERNS_PLACEHOLDER */',
        '\n'.join(match_patterns)
    )

    # Write output
    output_file = 'indie-wiki-buddy.user.js'
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(userscript)

    print(f"✅ Built userscript: {output_file}")

    # Calculate stats
    total_variants = sum(len(data['variants']) + (1 if data['default'] else 0) for data in origin_mapping.values())

    print(f"📊 Stats:")
    print(f"   - {len(all_sites)} languages")
    print(f"   - {sum(len(sites) for sites in all_sites.values())} total sites")
    print(f"   - {len(origin_mapping)} base domains")
    print(f"   - {total_variants} total variants")
    print(f"   - {len(match_patterns)} match patterns")

if __name__ == '__main__':
    build_userscript()
