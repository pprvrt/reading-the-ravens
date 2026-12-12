"""Browser checks on the built page (docs/index.html) with Playwright.

  python tests/browser.py interact                      # clicks through quizzes, lab, tabs, tooltip; reports page errors
  python tests/browser.py shots 1280 light "#f-oz@2.0,[data-plates=quick]"
                                                         # element screenshots; "@t" scrubs an animation to time t
  python tests/browser.py frames "#f-prog" 0.5,1.4,2.7 prog.png ["Scramble drill"]
                                                         # contact sheet of one animation at several times (optional tab)

Setup once:  pip install playwright pillow  &&  python -m playwright install chromium
Outputs go to tests/shots/ (git-ignored). Run `npm run build` first.
"""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / 'docs' / 'index.html').as_uri()
SHOTS = ROOT / 'tests' / 'shots'
SHOTS.mkdir(exist_ok=True)


def is_noise(text):
    # Web fonts may fail to load offline; that is not a page error.
    return 'Failed to load resource' in text


def open_page(p, width=1280, height=900, dark=False, motion='reduce'):
    b = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    pg = b.new_page(viewport={'width': width, 'height': height},
                    color_scheme='dark' if dark else 'light', reduced_motion=motion)
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and not is_noise(m.text) else None)
    pg.goto(PAGE)
    pg.wait_for_timeout(600)
    if motion=='reduce':
        pg.add_style_tag(content='.topbar{position:static!important}')
    return b, pg, errs


def scrub(pg, sel, t):
    pg.evaluate("""([s,t])=>{const r=document.querySelector(s).querySelector('input.scrub');
        if(r){r.value=t; r.dispatchEvent(new Event('input'));}}""", [sel, t])


def check_widths(pg):
    for width in [320,390,630,631,720,721,768,850,851,1280,1600]:
        pg.set_viewport_size({'width':width,'height':844})
        assert pg.evaluate('document.documentElement.scrollWidth <= innerWidth'), width
        assert pg.locator('#f-tree .tree-map').evaluate("""map=>{
            const field=map.getBoundingClientRect();
            const labels=[...map.querySelectorAll('button')].map(b=>b.getBoundingClientRect());
            return labels.length===9 && labels.every((a,i)=>
                a.left>=field.left && a.right<=field.right && a.top>=field.top && a.bottom<=field.bottom &&
                a.width>=32 && a.height>=32 && labels.slice(i+1).every(b=>
                    a.right<=b.left || b.right<=a.left || a.bottom<=b.top || b.bottom<=a.top));
        }"""), width
        assert pg.locator('#lab .matrix').evaluate("""grid=>{
            const rect=el=>el.getBoundingClientRect();
            const cells=[...grid.querySelectorAll('button')].map(rect);
            return cells.length===30 && cells.every((cell,i)=>
                cell.width>=24 && cell.height>=24 && cell.bottom<=rect(grid).bottom+.1 &&
                (i<6 || cell.top>cells[i-6].bottom)) &&
                rect(grid.nextElementSibling).top-cells.at(-1).bottom>=15;
        }"""), width
        assert pg.evaluate("""() => {
            const spreads = [...document.querySelectorAll('.cover-spread,.part-open,.study.broad,.route-open')];
            return spreads.length === 10 && spreads.every(el => {
                const {left,right} = el.getBoundingClientRect();
                return Math.abs(left)<1 && Math.abs(right-document.documentElement.clientWidth)<1;
            });
        }"""), width


def interact():
    with sync_playwright() as p:
        b, pg, errs = open_page(p)
        pg.set_default_timeout(5000)
        def click(selector, label):
            pg.locator(selector).get_by_role('button', name=label, exact=True).click()

        assert pg.locator('.deck:not([data-surface="Film"])').count() == 0
        tagline = pg.locator('#now').text_content()
        assert tagline == 'What to watch besides the ball' and tagline in pg.title()
        # The opening game is named above the first replay. Later studies
        # carry their own away and home marks alongside the matchup text.
        for game,ids in [
            ('BAL IND', 'cover f-oz f-arc f-choice f-pressure film-fake film-edge'),
            ('CIN BAL', 'f-screen film-cut f-higgins film-dive'),
            ('BAL ATL', 'f-rush3'),
            ('TEN BAL', 'f-pick f-strip'),
            ('BAL DAL', 'f-fade f-out f-drive film-pylons')
        ]:
            for id in ids.split():
                teams=pg.locator('#'+id+' .matchup [data-team]')
                assert teams.evaluate_all('els=>els.map(e=>e.dataset.team)') == game.split(), id
        assert pg.locator('.matchup [data-team]').evaluate_all("""async els=>{
            const logos=new Set(els.map(e=>getComputedStyle(e,'::before').backgroundImage));
            for (const url of logos) {
                if (!url.startsWith('url("data:image/svg+xml;base64,')) return false;
                const img=new Image();
                img.src=url.slice(5,-2);
                await img.decode();
            }
            return logos.size===6;
        }""")
        assert pg.locator('.film-print').evaluate_all("""figures => figures.map(f =>
            [f.closest('.chapter').id, f.querySelectorAll('img').length])""") == [
                ['ch-formation', 1], ['ch-pressure', 1], ['ch-doyle', 3],
                ['ch-attack', 2], ['ch-attack', 1], ['ch-situations', 3]]
        assert pg.locator('.film-row.pending').count() == 2
        portraits = pg.locator('img.portrait')
        assert portraits.count() == 4
        assert pg.locator('#reading-the-game img.portrait').get_attribute('alt').startswith('Jesse Minter')
        for portrait in portraits.all():
            portrait.scroll_into_view_if_needed()
            portrait.evaluate('img => img.decode()')
            assert portrait.evaluate("""img => img.naturalWidth === +img.getAttribute('width')
                && img.naturalHeight === +img.getAttribute('height')""")
        # Official names take priority over ambiguous surnames. Keep No. 0.
        assert pg.locator('#sources .player, svg .player, .player .player').count() == 0
        assert pg.locator('[data-player="Keondre Jackson"] .jersey').first.inner_text() == '39'
        assert pg.locator('[data-player="Roquan Smith"] .jersey').first.inner_text() == '0'
        assert pg.locator('#f-pressure [data-player*="Jones"]').count() == 0
        lamar = pg.locator('#f-boot .prompt [data-player="Lamar Jackson"]').first
        lamar.hover()
        card = pg.locator('#player-card')
        assert card.is_visible() and 'Louisville' in card.inner_text()
        assert card.locator('img').evaluate('img=>img.decode().then(()=>img.naturalWidth===200)')
        pg.keyboard.press('Escape')
        assert not card.is_visible()
        lamar.focus()
        assert card.is_visible()
        pg.keyboard.press('Escape')
        assert not card.is_visible()
        ball = pg.locator('#f-boot .ballc')
        assert ball.is_visible()
        scrub(pg,'#f-boot',0)
        snap_y = float(ball.get_attribute('cy'))
        scrub(pg,'#f-boot',.3)
        assert ball.is_visible() and float(ball.get_attribute('cy')) > snap_y
        scrub(pg,'#f-boot',-1.2)
        assert not pg.is_visible('#f-boot .prompt .tools')
        # The prompt and field share one timeline and playback state.
        click('#f-boot .transport','Play')
        pg.wait_for_function("Number(document.querySelector('#f-boot .scrub').value) > -1.1")
        click('#f-boot .prompt','Pause')
        assert pg.locator('#f-boot .transport .btn').get_attribute('aria-label') == 'Play'
        click('#f-boot .prompt','Resume')
        assert pg.locator('#f-boot .transport .btn').get_attribute('aria-label') == 'Pause'
        # The range rounds to 1.20 a frame before the actual freeze on some runs.
        pg.wait_for_selector('#f-boot .prompt .tools')
        assert not pg.is_visible('#f-boot .prompt > .action')
        # This page was opened with reduced motion.
        assert pg.locator('#f-boot .prompt .tools button').evaluate_all(
            "buttons => buttons.every(b=>getComputedStyle(b).animationName==='none')")
        # A pointer left on Resume mustn't give one answer a head start.
        options = pg.locator('#f-boot .prompt .tools button')
        fills = "buttons => new Set(buttons.map(b=>getComputedStyle(b).backgroundColor)).size"
        assert options.evaluate_all(fills) == 1
        options.last.hover()
        assert options.evaluate_all(fills) == 2
        field = pg.locator('#f-boot .board svg')
        crop = field.get_attribute('viewBox')
        assert ball.is_visible()
        mesh_y = ball.get_attribute('cy')
        click('#f-boot','Jackson')
        assert ball.is_visible() and ball.get_attribute('cy') != mesh_y
        assert field.get_attribute('viewBox') == crop
        assert pg.locator('#f-boot .scrub').input_value() == '1.2'
        assert pg.is_visible('#f-boot .keeper')
        assert not pg.is_visible('#f-boot .beats')
        click('#f-boot','Continue the play')
        assert field.get_attribute('viewBox') == crop
        pg.locator('#f-boot .snap-review summary').click()
        assert pg.is_visible('#f-boot .beats')
        assert not pg.is_visible('#f-boot .view-options')
        click('#f-boot','Settings')
        pg.get_by_role('combobox',name='Jump to play event').first.select_option(label='Release')
        pg.keyboard.press('Escape')
        assert not pg.is_visible('#f-boot .view-options')
        assert pg.locator('#f-boot .scrub').input_value() == '3.3'
        assert field.get_attribute('viewBox') == crop
        click('#f-boot','Expand')
        assert pg.locator('#f-boot dialog').evaluate("el => getComputedStyle(el).colorScheme") == 'dark'
        click('#f-boot','Zoom in')
        pg.keyboard.press('Escape')
        pg.wait_for_selector('#f-boot dialog',state='hidden')
        # The raised formation and its overhead reference show the same eleven.
        roles = pg.locator('#f-field > svg .field-player text').all_text_contents()
        assert sorted(roles) == sorted('LT LG C RG RT QB RB X H Y Z'.split())
        # All eleven discs have the same size, with a gap between their rims.
        assert pg.locator('#f-field > svg .field-player circle:last-of-type').evaluate_all("""discs => {
            const r = discs[0].r.baseVal.value;
            const diameter = 2*r + parseFloat(getComputedStyle(discs[0]).strokeWidth);
            const centers = discs.map(d => new DOMPoint(d.cx.baseVal.value, d.cy.baseVal.value)
                .matrixTransform(d.parentNode.transform.baseVal.getItem(0).matrix));
            return discs.length === 11 && discs.every(d => d.r.baseVal.value === r) &&
                centers.every((a,i) => centers.slice(i+1).every(b => Math.hypot(a.x-b.x,a.y-b.y)>diameter));
        }""")
        assert pg.locator('#field-overhead .board .pl').count() == len(roles)
        assert not pg.is_visible('#field-overhead')
        # Study prompts leave the original controls in place, even on a second guess.
        assert pg.locator('#broadcast svg text').all_text_contents().count('S')==2
        assert not pg.is_visible('#motion-read .motion-after')
        for choice in ['Zone','Man']:
            click('#motion-read',choice)
            assert pg.locator('#motion-read [aria-pressed=true]').inner_text()==choice
            assert pg.is_visible('#motion-read .motion-after')
            assert pg.locator('#motion-read .study-time input').input_value()=='1'
        shade=pg.locator('#shade-study input')
        for key,tech,side in [('Home','2i',-1),('ArrowRight','2',0),('End','3',1)]:
            shade.press(key)
            assert tech+' technique' in pg.inner_text('#shade-study figcaption')
            assert pg.locator('#shade-study .lineman').evaluate_all("""(players, side) => {
                const helmet = role => players.find(p=>p.textContent.trim()===role)
                    .querySelector('circle').getBoundingClientRect();
                const dt=helmet('DT'), rg=helmet('RG');
                return players.length===6 && dt.bottom<rg.top && Math.sign(dt.x-rg.x)===side;
            }""", side)
        # All three calls disguise their responsibilities with the same shell.
        # Project each defender into the oval's own coordinates to check who is deep.
        shell=pg.locator('#shell-study')
        starts=shell.locator('.drop circle').evaluate_all("dots=>dots.map(d=>[d.cx.baseVal.value,d.cy.baseVal.value])")
        for call,word,deep in [('Cover 4','quarter',[0,1,2,3]),('Cover 3','third',[0,1,3]),('Cover 2','half',[1,2])]:
            click('#shell-study',call)
            assert shell.locator('[aria-pressed=true]').inner_text()==call
            assert word in shell.locator('figcaption').inner_text()
            assert shell.locator('svg').get_attribute('aria-label').startswith(call)
            assert shell.locator('.drop circle').evaluate_all("dots=>dots.map(d=>[d.cx.baseVal.value,d.cy.baseVal.value])")==starts
            assert shell.evaluate("""el=>{
                const players=[...el.querySelectorAll('.defender')];
                return [...el.querySelectorAll('.deep-zone ellipse')].map(oval=>{
                    const inverse=oval.getCTM().inverse();
                    return players.findIndex(player=>oval.isPointInFill(
                        new DOMPoint().matrixTransform(player.getCTM()).matrixTransform(inverse)));
                });
            }""")==deep
        tree=pg.locator('#f-tree')
        trace=tree.locator('.tree-trace')
        assert trace.locator('circle').count()==2
        tree.scroll_into_view_if_needed()
        frame=tree.bounding_box()
        for i,name in enumerate(['Flat','Slant','Comeback','Curl','Out','Dig','Corner','Post','Go'],1):
            route=tree.get_by_role('button',name=f'{i} {name}',exact=True)
            route.click()
            assert route.get_attribute('aria-pressed')=='true'
            assert tree.locator('[aria-pressed=true]').count()==1
            assert name in tree.get_by_role('status').inner_text()
            assert trace.locator('polyline').count()==1
            assert trace.locator('circle').count()==(0 if name=='Go' else 1)
            assert tree.bounding_box()==frame
        route.press('Enter')
        assert tree.locator('[aria-pressed=true]').count()==0
        assert trace.locator('circle').count()==2 and 'Slant or dig?' in tree.get_by_role('status').inner_text()
        click('#smash-study','Take the short throw')
        assert 'safety arrives late' in pg.inner_text('#smash-study figcaption')
        click('#smash-study','Sink deeper')
        assert 'high-low' in pg.inner_text('#smash-study figcaption')
        for img in pg.locator('.detail img,.route-open img').all():
            img.scroll_into_view_if_needed()
            img.evaluate('img=>img.decode()')
        # The sideline study is part of the article before the quiz is touched.
        sideline=pg.locator('#sideline')
        assert sideline.is_visible() and sideline.locator('svg .pursuit').is_visible()
        assert 'Moore' not in sideline.text_content()
        assert 'Moore' not in sideline.locator('svg').get_attribute('aria-label')
        assert '?' in sideline.locator('svg text').all_text_contents()
        assert '17' not in sideline.locator('svg text').all_text_contents()
        for sel, stop, answer, finish, outcome in [
            ('#f-oz', 3.7, 'Moore (17)', 7.4, 'Touchdown.'),
            ('#f-choice', 1.65, 'Cross behind the safety', 10.75, 'Touchdown.'),
            ('#f-screen', 3.55, 'Cut back inside', 9.25, 'Touchdown.'),
            ('#f-arc', .9, 'Give to Henry', 4.85, 'Touchdown.'),
            ('#f-pick', 3.65, 'Simpson (32)', 9.3, 'A 24-yard return.'),
            ('#f-rush3', 3, 'Toward the right sideline', 5.9, 'Three yards needed. 25 gained.'),
            ('#f-higgins', 4.1, 'Bend back left', 10.8, 'A 44-yard gain.'),
            ('#f-strip', 5.95, 'Hawkins (S)', 9.3, 'Baltimore ball.'),
            ('#f-fade', 1.15, 'Wiggins alone', 3.35, 'Wiggins breaks it up.'),
            ('#f-out', 1.65, 'Front pylon', 3.35, 'The throw is gone.'),
            ('#f-drive', 3.35, 'The middle works', 5.95, 'One second left.'),
            ('#f-pressure', .8, 'Robinson (95)', 2.85, 'Incomplete.')
        ]:
            assert not pg.is_visible(sel+' .prompt .tools')
            assert pg.locator(sel+' .prompt > .action').inner_text() == 'Play the snap'
            assert pg.is_visible(sel+' .transport .btn')
            recap = {'#f-screen':'#film-cut', '#f-out':'#film-pylons'}.get(sel)
            if recap:
                pg.locator(sel).evaluate('s => s.scrollIntoView()')
                row = pg.locator(recap+' .film-row')
                assert row.locator('img').first.is_visible()
                assert not row.locator('img').last.is_visible()
                if sel=='#f-out':
                    assert row.locator('.film-before').is_visible()
                reserved = row.evaluate('r=>r.offsetHeight')
            scrub(pg,sel,stop)
            assert not pg.is_visible(sel+' .prompt > .action')
            board = pg.locator(sel+' .board svg')
            view = board.get_attribute('viewBox')
            click(sel,answer)
            if recap:
                assert row.locator('img').last.is_visible() and reserved > 0
                assert not row.locator('.film-before').is_visible()
                assert reserved == row.evaluate('r=>r.offsetHeight')
            assert board.locator('.keeper').count() == (1 if sel == '#f-arc' else 0)
            if sel == '#f-screen':
                assert board.locator('.ballc').is_visible()
                assert pg.locator(sel+' .prompt [data-player="John Simpson"] .jersey').inner_text() == '74'
            if sel == '#f-oz':
                assert sideline.locator('[data-player="Chris Moore"]').is_visible()
                assert 'Moore' in sideline.locator('svg').get_attribute('aria-label')
                assert '17' in sideline.locator('svg text').all_text_contents()
            assert float(pg.locator(sel+' .scrub').input_value()) == stop
            assert board.get_attribute('viewBox') == view
            assert not pg.is_visible(sel+' .snap-review')
            click(sel,'Continue the play')
            assert not pg.is_visible(sel+' .prompt > .action')
            assert board.get_attribute('viewBox') == view
            assert pg.is_visible(sel+' .snap-review')
            scrub(pg,sel,finish)
            if sel == '#f-rush3':
                assert board.evaluate("""svg=>{
                    const ball=svg.querySelector('.ballc').getBBox(), view=svg.viewBox.baseVal;
                    return ball.x+ball.width < view.x+view.width;
                }""")
            if sel == '#f-oz':
                assert pg.is_visible('#sideline')
                assert 'Moore' in pg.locator('#sideline svg').text_content()
                click('#sideline','Play')
                pg.wait_for_function("Number(document.querySelector('#sideline input').value)<4.8")
                click('#sideline','Pause')
                seek=pg.locator('#sideline input')
                seek.press('End')
                assert seek.input_value()=='7.4'
                assert 'Moore' not in pg.locator('#sideline svg').text_content()
                seek.press('Home')
                assert seek.input_value()=='3.7'
            assert pg.locator(sel+' .prompt h2').inner_text() == outcome
        for i in range(1,8):
            q = pg.locator(f'#q{i}')
            assert q.locator('.blind').count()==1
            assert not q.get_by_role('button',name='Settings').is_visible()
            assert not q.locator('.tag').is_visible()
            assert not q.locator('.ghost').is_visible()
            assert not q.locator('.zones').is_visible()
            assert not q.locator('.flight').is_visible()
            label=q.locator('.board svg').get_attribute('aria-label')
            assert label and not any(x in label for x in ['12 personnel','Cover 1','Cover 3','Dropback pass'])
        click('#q3','Replay motion')
        assert pg.locator('#q3 .scrub').get_attribute('max')=='-0.15'
        # Mouse, keyboard and the two selectors share the same active matchup.
        matrix=pg.locator('#lab .matrix')
        selected=matrix.locator('button[aria-pressed=true]')
        assert selected.count()==1 and 'Smash against Cover 2' in selected.get_attribute('aria-label')
        last=matrix.locator('button').last
        last.click()
        assert selected.count()==1 and 'Dagger against Cover 6' in selected.get_attribute('aria-label')
        assert matrix.locator('.rh.cur').inner_text()=='Dagger'
        assert matrix.locator('.h.cur').inner_text()=='C6'
        assert pg.locator('#lab .seg button[aria-pressed=true]').all_text_contents()==['Cover 6','Dagger']
        last.press('Shift+Tab')
        assert matrix.locator(':focus-visible').evaluate('el=>parseFloat(getComputedStyle(el).outlineOffset)<0')
        pg.keyboard.press('Enter')
        assert 'Dagger against Cover 4' in selected.get_attribute('aria-label')
        click('#lab .seg[aria-label=Concept]','Smash')
        click('#lab .seg[aria-label=Coverage]','Cover 2')
        assert 'Smash against Cover 2' in selected.get_attribute('aria-label')
        click('#lab','Try a blind read')
        assert not pg.is_visible('#lab .matrix')
        click('#lab .drill','Cover 2')
        click('#lab .drill','Y')
        assert 'Your throw to Y' in pg.inner_text('#lab .drill')
        click('#lab .drill','New defense')
        click('#lab .drill','Return to lab')
        click('#f-lines','Settings')
        pg.locator('#f-lines [aria-label="Playback speed"]').select_option('1')
        for style in ('Playbook','Film'):
            click('#f-lines .palettes',style)
            assert pg.locator('#f-lines .deck').get_attribute('data-surface') == style
        scrub(pg,'#f-lines',.45)
        click('#f-lines','Pass')
        assert pg.locator('#f-lines .scrub').input_value()=='0.45'
        pg.locator('#f-lines [aria-label="Diagram layer"]').select_option('Clean')
        assert not pg.is_visible('#f-lines .ghost')
        click('#f-lines','TV crop')
        click('#f-lines','Full field')
        for i in range(1, 8):
            pg.click(f'#q{i} .opt >> nth=1')
        print('quiz', pg.inner_text('#q7 .score'))
        click('#q1','Try again')
        assert pg.is_visible('#q1 .blind')
        pg.locator('#q1 .opt').first.click()
        assert '7 first attempts' in pg.inner_text('#q1 .score')
        click('#q1','Different look')
        pg.locator('#q1 .opt').filter(has_text='21 personnel').click()
        assert 'Correct.' in pg.inner_text('#q1 .answer')
        for n,option,why in [(3,'Likely man','zone defense'),(5,'Account for five','Four rush')]:
            click(f'#q{n}','Try again')
            pg.locator(f'#q{n} .opt').filter(has_text=option).click()
            result=pg.inner_text(f'#q{n} .answer')
            assert 'Correct.' in result and why in result
        click('#q3','Different look')
        assert 'back splits out' in pg.inner_text('#q3 h5')
        assert pg.is_visible('#q3 .blind')
        pg.locator('#q3 .opt').filter(has_text='W stays outside').click()
        assert 'Correct.' in pg.inner_text('#q3 .answer')
        click('#q3','Different look')
        assert 'nickel' in pg.inner_text('#q3 h5')
        # Both sets use the same paths. Only the chapter adds receiver numbers.
        assert pg.locator('#glossary-list .sketch').count()==5
        assert pg.locator('.concepts .sketch').count()==5
        for key,labels in [('smash','2 1'),('flood','1 2 RB'),('mesh','2 2'),
                           ('four-verts','1 2 2 1'),('dagger','2 1')]:
            card=pg.locator(f'.concepts [data-concept="{key}"]')
            sketch=card.locator('.sketch')
            assert sketch.is_visible() and sketch.locator('text').all_text_contents()==labels.split()
            term=pg.locator('#glossary-list').get_by_text(card.locator('h6').inner_text(),exact=True)
            paths="els => els.map(el=>el.getAttribute('points'))"
            assert sketch.locator('polyline').evaluate_all(paths)==term.locator('..').locator('polyline').evaluate_all(paths)
        assert pg.locator('#ch-snap .turn [data-player="Nate Wiggins"]').count()==1
        pg.locator('#turn-example').click()
        assert pg.locator('#f-covs .seg [aria-pressed=true]').inner_text()=='Cover 3'
        assert pg.locator('#f-covs .scrub').input_value()=='1.8'
        for label in ('Cover 4','Cover 3 match','Cover 3 buzz'):
            click('#f-covs',label)
            assert pg.locator('#f-covs .scrub').input_value()=='1.8'
        for c in ['Cover 0', 'Cover 1', 'Cover 2', 'Cover 3', 'Cover 4', 'Cover 6']:
            for r in ['Smash', 'Flood', 'Mesh', 'Four verticals', 'Dagger']:
                pg.click(f'#lab .seg button:text-is("{c}")')
                pg.click(f'#lab .seg button:text-is("{r}")')
        scrub(pg,'#f-lines',.5)
        for t in ['Pass', 'Play-action', 'Screen', 'Gap (pull)', 'Fake pull']:
            pg.click(f'#f-lines .seg button:text-is("{t}")')
            assert pg.locator('#f-lines .scrub').input_value()=='0.5'
        for k in ['12', '21', '22', '13', '10']:
            pg.click(f'#f-pers .seg button:text-is("{k}")')
        pg.click('#f-prog .seg button:text-is("Scramble drill")')
        term = pg.locator('#ch-front .g').first
        term.scroll_into_view_if_needed()
        pg.wait_for_timeout(300)
        term.hover()
        pg.wait_for_timeout(200)
        print('tooltip shown', pg.evaluate("document.getElementById('tip').classList.contains('on')"))
        print('numbered chapters', pg.evaluate("document.querySelectorAll('section.chapter:not(#glossary):not(#sources)').length"))
        print('plates', pg.evaluate("document.querySelectorAll('.plate').length"))
        print('glossary entries', pg.evaluate("document.querySelectorAll('#glossary-list div').length"))
        print('undefined glossary terms', pg.evaluate("[...document.querySelectorAll('.g')].filter(e=>!GLOSS[e.dataset.g]).map(e=>e.dataset.g)"))
        print('horizontal overflow', pg.evaluate('document.documentElement.scrollWidth > innerWidth'))
        check_widths(pg)
        assert pg.evaluate("[...document.querySelectorAll('.g')].every(e=>GLOSS[e.dataset.g])")
        assert pg.locator('.plate').count()==38
        pg.evaluate("document.fonts.ready")
        # SVGs clip their contents at the viewBox. Check computed type sizes
        # and zone extents, which pure player-coordinate checks cannot catch.
        clipped = pg.locator('.plate svg').evaluate_all("""svgs=>svgs.flatMap(svg=>{
            const {width,height}=svg.viewBox.baseVal;
            return [...svg.querySelectorAll('text,ellipse,circle,rect.pdr')].filter(el=>{
                const b=el.getBBox();
                return b.x<-.1 || b.y<-.1 || b.x+b.width>width+.1 || b.y+b.height>height+.1;
            }).map(el=>[svg.getAttribute('aria-label'),el.textContent || el.tagName]);
        })""")
        assert not clipped, clipped
        assert pg.locator('.matrix button').count()==30
        # The source guide pairs the same still with the paused replay and
        # links back to each reconstructed play, including the opening fake.
        example=pg.locator('#source-example')
        assert example.locator('img').get_attribute('src')==pg.locator('#film-fake img').get_attribute('src')
        assert example.locator('svg text').all_text_contents()[-2:]==['8','22']
        index=pg.locator('#sources .source-index')
        assert index.locator('details').count()==6
        assert index.locator('details[open]').count()==0
        listed=index.locator('a[href^="#f-"]').evaluate_all('links=>links.map(a=>a.hash.slice(1))')
        assert sorted(listed)==sorted(pg.locator('.fig.opening').evaluate_all('plays=>plays.map(p=>p.id)'))
        # The dropdown follows the article index, with each opener above its chapters.
        pg.add_style_tag(content='.topbar{position:sticky!important}')
        parts=pg.locator('.part-open').evaluate_all('els=>els.map(e=>[e.id,e.dataset.part])')
        assert len(parts)==4 and all(key and title for key,title in parts)
        order='links=>links.map(a=>a.hash)'
        assert pg.locator('#jump a').evaluate_all(order)==pg.locator('#toc a').evaluate_all(order)
        assert pg.locator('#jump [role=group]').evaluate_all(
            'groups=>groups.map(g=>g.querySelectorAll("a").length)'
        )==[11,2,3,5,2]
        assert pg.locator('#jump a.part').evaluate_all('links=>links.map(a=>[a.hash.slice(1),a.textContent])')==parts
        assert pg.locator('#toc .part a').evaluate_all('links=>links.map(a=>[a.hash.slice(1),a.textContent])')==parts
        trigger=pg.locator('.contents summary')
        menu=pg.locator('#jump')
        for key,title in parts:
            trigger.click()
            menu.locator(f'a[href="#{key}"]').click()
            pg.wait_for_function('t=>document.getElementById("now").textContent===t',arg=title)
            assert 0<=pg.locator('#'+key).bounding_box()['y']<120
            assert menu.is_hidden()
        pg.set_viewport_size({'width':320,'height':568})
        trigger.click()
        assert menu.evaluate("""nav=>{
            const r=nav.getBoundingClientRect();
            return r.left>=0 && r.right<=innerWidth && r.bottom<=innerHeight && nav.scrollWidth<=nav.clientWidth &&
                [...nav.querySelectorAll('.part')].every(a=>a.nextElementSibling.querySelector('span').getBoundingClientRect().left>
                    a.getBoundingClientRect().left+parseFloat(getComputedStyle(a).paddingLeft));
        }""")
        menu.locator('a[href="#ch-presnap"]').click()
        assert menu.is_hidden() and pg.url.endswith('#ch-presnap')
        trigger.press('Enter')
        menu.locator('a[aria-current="location"][href="#ch-presnap"]').wait_for()
        pg.keyboard.press('Escape')
        assert menu.is_hidden() and trigger.evaluate('s=>document.activeElement===s')
        pg.goto(PAGE+'#opening-source')
        pg.locator('#opening-source').wait_for(state='visible')
        assert index.locator('details').first.evaluate('d=>d.open')
        print('errors', errs[:10] or 'none')
        b.close()
        if errs:
            sys.exit(1)


        b, pg, errs = open_page(p,390,844,dark=True,motion='no-preference')
        pg.set_default_timeout(10000)
        # Record starts so the test doesn't depend on catching a short animation.
        pg.evaluate("""() => {
            window.cues = [];
            document.addEventListener('animationstart', e => {
                if (e.animationName==='choice-glow') cues.push(e.target);
            });
        }""")
        def check_cue(group, count):
            el=pg.locator(group)
            el.evaluate("g => g.scrollIntoView({block:'center',behavior:'instant'})")
            pg.wait_for_function("g => cues.filter(b=>g.contains(b)).length > 0",arg=el.element_handle())
            assert el.evaluate("g => cues.filter(b=>g.contains(b)).length")==count

        henry = pg.locator('#f-boot .setup .player').first
        henry.click()
        card = pg.locator('#player-card')
        assert card.is_visible() and 'Alabama' in card.inner_text()
        box = card.bounding_box()
        assert box['x']>=0 and box['x']+box['width']<=390
        henry.click()
        assert not card.is_visible()
        click('#f-boot .prompt','Play the snap')
        pg.wait_for_selector('#f-boot .prompt .tools')
        check_cue('#f-boot .prompt .tools',2)
        pg.wait_for_function("!document.querySelector('#f-boot .choice-glow')")
        assert pg.evaluate("cues.every(b=>b.matches('#f-boot .prompt .tools button'))")
        click('#f-boot','Henry')
        assert pg.locator('#f-boot .scrub').input_value() == '1.2'
        assert 'Henry sold the fake' in pg.inner_text('#f-boot .prompt')
        click('#f-boot','Continue the play')
        pg.wait_for_function("Number(document.querySelector('#f-boot .scrub').value) > 1.3")
        # Skip the full-field read and play the close-up directly on mobile.
        full=pg.locator('#f-oz .scrub')
        before=full.input_value()
        assert pg.is_visible('#sideline') and 'Moore' not in pg.inner_text('#sideline')
        click('#sideline','Play')
        pg.wait_for_selector('#sideline [data-player="Chris Moore"]')
        click('#sideline','Pause')
        assert '17' in pg.locator('#sideline svg text').all_text_contents()
        assert full.input_value()==before and full.get_attribute('max')=='3.7'
        pg.locator('.field-plan summary').click()
        assert pg.locator('#field-overhead .board svg').evaluate("""svg => {
            const bounds=svg.getBoundingClientRect();
            return [...svg.querySelectorAll('.callout')].every(label=>{
                const box=label.getBoundingClientRect();
                return box.left>=bounds.left && box.right<=bounds.right;
            });
        }""")
        click('#field-overhead','Expand')
        pg.keyboard.press('Escape')
        pg.wait_for_selector('#field-overhead dialog',state='hidden')
        pg.locator('.field-plan summary').click()
        check_cue('#motion-read .motion-before .actions',2)
        assert pg.evaluate("!cues.some(b=>b.matches('[data-replay]'))")
        check_cue('#smash-study .actions',2)
        check_cue('#q1 .opts',4)
        click('#lab','Try a blind read')
        lab_choices='#lab .drill [role=status] + .tools'
        check_cue(lab_choices,6)
        click('#lab .drill','Cover 3')
        pg.locator('#lab .drill').get_by_role('button',name='X',exact=True).wait_for()
        check_cue(lab_choices,5)
        release=float(pg.locator('#lab .drill .scrub').get_attribute('max'))
        scrub(pg,'#lab .drill',release-.3)
        assert not pg.is_visible(lab_choices)
        scrub(pg,'#lab .drill',release)
        assert pg.is_visible(lab_choices)
        assert pg.evaluate("cues.filter(b=>b.matches('#lab .drill [role=status] + .tools button')).length")==5
        click('#lab .drill','X')
        assert 'Your throw to X' in pg.inner_text('#lab .drill')
        # A reader who skips the predictions can reach every image directly.
        for figure in pg.locator('.film-print').all():
            figure.evaluate("f=>f.scrollIntoView({behavior:'instant'})")
            figure.locator('img').last.wait_for(state='visible')
            assert figure.locator('img').evaluate_all("""async images => {
                await Promise.all(images.map(i=>i.decode()));
                return images.every(i=>i.alt && i.src.startsWith('data:image/webp;base64,') &&
                    i.naturalWidth===+i.getAttribute('width') && i.naturalHeight===+i.getAttribute('height'));
            }""")
        pg.evaluate("window.scrollTo({top:0,behavior:'instant'})")
        pg.wait_for_function("tag=>document.getElementById('now').textContent===tag", arg=tagline)
        assert pg.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errs, errs
        b.close()
        print('mobile playback and dark mode passed')


def shots(width, theme, specs):
    with sync_playwright() as p:
        b, pg, errs = open_page(p, int(width), dark=(theme == 'dark'))
        print('horizontal overflow', pg.evaluate('document.documentElement.scrollWidth'), 'vs', width)
        for spec in specs.split(','):
            sel, t = spec.split('@') if '@' in spec else (spec, None)
            el = pg.query_selector(sel)
            if not el:
                print('missing', sel)
                continue
            if t is not None:
                scrub(pg, sel, t)
            el.scroll_into_view_if_needed()
            pg.wait_for_timeout(150)
            name = ''.join(ch if ch.isalnum() or ch in '-_' else '_' for ch in sel).strip('_')
            out = SHOTS / f"{name}{'_' + t if t else ''}_{theme}_{width}.png"
            el.screenshot(path=str(out))
            print('saved', out.relative_to(ROOT))
        check_widths(pg)
        assert pg.evaluate("[...document.querySelectorAll('.g')].every(e=>GLOSS[e.dataset.g])")
        assert pg.locator('.plate').count()==38
        assert pg.locator('.matrix button').count()==30
        print('errors', errs[:10] or 'none')
        b.close()


def frames(sel, times, out, tab=None):
    from PIL import Image
    with sync_playwright() as p:
        b, pg, _ = open_page(p, 1280, 1000)
        if tab:
            pg.click(f'{sel} .seg button:text-is("{tab}")')
        ims = []
        for t in times.split(','):
            scrub(pg, sel, t)
            el = pg.query_selector(sel + ' .board')
            el.scroll_into_view_if_needed()
            pg.wait_for_timeout(60)
            f = SHOTS / f'_frame_{t}.png'
            el.screenshot(path=str(f))
            ims.append(Image.open(f))
        b.close()
    w, h = ims[0].size
    cols = min(len(ims), 3)
    rows = (len(ims) + cols - 1) // cols
    sheet = Image.new('RGB', (w * cols, h * rows), 'white')
    for i, im in enumerate(ims):
        sheet.paste(im, ((i % cols) * w, (i // cols) * h))
    sheet.save(SHOTS / out)
    print('saved', (SHOTS / out).relative_to(ROOT))


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'interact'
    if cmd == 'interact':
        interact()
    elif cmd == 'shots':
        shots(sys.argv[2], sys.argv[3], sys.argv[4])
    elif cmd == 'frames':
        frames(sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else None)
    else:
        print(__doc__)
