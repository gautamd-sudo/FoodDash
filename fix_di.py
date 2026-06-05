import os
import re

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We want to match: constructor(..., private readonly someService: SomeService, ...)
    # Let's find constructors
    
    constructor_pattern = re.compile(r'constructor\s*\(([^)]+)\)', re.MULTILINE)
    
    def replacer(match):
        params_str = match.group(1)
        # Split parameters by comma, but be careful with nested stuff (assume simple cases)
        params = [p.strip() for p in params_str.split(',')]
        new_params = []
        for p in params:
            if not p:
                continue
            if '@Inject(' in p:
                new_params.append(p)
                continue
                
            # match param: e.g. "private readonly myService: MyService"
            param_match = re.search(r'([a-zA-Z0-9_]+)\s*:\s*([a-zA-Z0-9_<>]+)$', p)
            if param_match:
                param_type = param_match.group(2)
                # extract base type without generic if any (e.g. Model<Document>)
                base_type = param_type.split('<')[0]
                if base_type not in ['string', 'number', 'boolean', 'any', 'any[]', 'string[]']:
                    new_param = f"@Inject({base_type}) {p}"
                    new_params.append(new_param)
                else:
                    new_params.append(p)
            else:
                new_params.append(p)
                
        return f"constructor({', '.join(new_params)})"

    new_content = constructor_pattern.sub(replacer, content)
    
    # ensure Inject is imported from @nestjs/common if we added it
    if '@Inject(' in new_content and 'import { Inject ' not in new_content and 'import { Inject,' not in new_content and 'Inject } from \'@nestjs/common\'' not in new_content:
        # replace import { ... } from '@nestjs/common' with import { ..., Inject } from '@nestjs/common'
        new_content = re.sub(r'import\s*{\s*([^}]+?)\s*}\s*from\s*\'@nestjs/common\';', r'import { \1, Inject } from \'@nestjs/common\';', new_content, count=1)
        if 'Inject } from' not in new_content:
            new_content = "import { Inject } from '@nestjs/common';\n" + new_content

    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Fixed {filepath}")

for root, _, files in os.walk('apps/api/src'):
    for file in files:
        if file.endswith('.ts'):
            process_file(os.path.join(root, file))
