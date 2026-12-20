"""Optional regression check. Run from project root with Python, PyYAML, Git and Bash."""
from pathlib import Path
import tempfile, subprocess as sp, os, yaml
w=yaml.load(Path('.github/workflows/render.yml').read_text(),Loader=yaml.BaseLoader)
assert set(w['on'])=={'push','workflow_dispatch'}
steps=w['jobs']['render']['steps']
for step in steps:
    if 'run' in step: sp.run(['bash','-n'],input=step['run'],text=True,check=True)
with tempfile.TemporaryDirectory() as d:
    root=Path(d)
    def git(*args):
        return sp.check_output(['git','-C',d,*args],text=True).strip()
    git('init','-q')
    def commit():
        git('add','stories')
        git('-c','user.email=qa@example.org','-c','user.name=QA','commit','-qm','test')
        return git('rev-parse','HEAD')
    def check(expected,before='0'*40,manual=''):
        env=dict(os.environ,EVENT_NAME='workflow_dispatch' if manual else 'push',MANUAL_STORY=manual,AFTER=git('rev-parse','HEAD'),BEFORE=before,RUNNER_TEMP=d,GITHUB_EVENT_PATH=d+'/event',GITHUB_OUTPUT=d+'/result')
        r=sp.run(['bash','-e','-c',steps[1]['run']],env=env,cwd=d)
        if expected is None: assert r.returncode!=0
        else:
            assert r.returncode==0 and (root/'untold-story-list.txt').read_text().splitlines()==expected
            assert (root/'result').read_text().splitlines()[-1]=='count='+str(len(expected))
    (root/'event').write_text('{}')
    (root/'stories').mkdir()
    parts=[f'stories/bhopal-part-0{i}.json' for i in range(1,4)]
    for p in parts: (root/p).write_text('{"autoNarration":true}')
    a,b='stories/bhopal-1984-V1.2.0.json','stories/valley-v1.1.json'
    (root/a).write_text('{}')
    first=commit()
    check(parts)
    check(parts,manual='all-bhopal')
    check(parts[:1],manual=parts[0])
    check(None,manual='stories/../event.json')
    (root/a).write_text('{ }')
    commit()
    (root/b).write_text('{}')
    last=commit()
    check([a,b],first)
    check([b])
    (root/b).unlink()
    commit()
    check([],last)
    print('PASS: YAML, bash syntax and 7 GitHub selection scenarios')
