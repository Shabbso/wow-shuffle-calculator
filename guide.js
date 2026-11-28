(() => {
  const toggle = $('coin-icons');
  toggle.checked = state.coinIcons !== false;
  document.documentElement.classList.toggle('use-coins', toggle.checked);
  toggle.onchange = () => {
    document.documentElement.classList.toggle('use-coins', toggle.checked);
    state.coinIcons = toggle.checked;
    save();
  };

  const help = $('help-dialog');
  const topics = [
    ['Setups, saving and display', [
      'Choose New setup for a blank recipe. Profit shuffle estimates earnings from selling the output. Buy or craft compares the cost of acquiring it ready-made with making it. Use the setup type selector to switch.',
      'Saved setups groups recipes by type. Organize setups changes their order and category. Duplicate makes an editable copy. Delete removes the selected setup after confirmation.',
      'Recipes, sales and preferences save automatically in this browser on this device. Clearing site data removes them. WoW coin icons switches between coins and the g, s and c abbreviations. Quick start replays the walkthrough.'
    ]],
    ['Finished items, reagents and recipes', [
      'Type a finished item or reagent and select a suggestion to link its item ID. Check the name and profession to distinguish a finished item from its pattern. Linked names open Wowhead and support item tooltips. You can also type a custom name.',
      'Use the profession recipe button (or Find recipe), review the yield and material quantities, then Apply recipe. Matching rows keep their prices and nested recipes. The replacement checkbox adopts catalog quantities and removes extra materials.',
      'For manual recipes, set Items made by one craft and add reagents for one craft. Use a reagent’s recipe button or Add crafting recipe to enter its ingredients inline. Each level has its own yield. Set Use to Cheapest available, Buy from AH or Craft it.',
      'Remove reagent or Remove material deletes that row and its nested recipe. Remove finished item clears the output and its prices. The setup itself remains available for editing.'
    ]],
    ['Batch size, fees and manual prices', [
      'Crafts in batch is the number of times you perform the finished recipe. Five crafts with a yield of two gives ten items to sell. Enter the sale price for one finished item before fees, or the ready-made buy price in a Buy or craft setup.',
      'Enter each reagent’s unit price as 1g50s, 8s60c or 25c. A bare 7.05 means 7s 5c. A blank means unknown and 0c means free. Enter vendor prices here too.',
      'AH cut is the percentage taken from each sale. Other costs per sale adds an expense to each finished item. Profit target per sale sets your desired margin and drives the maximum buy prices.'
    ]],
    ['Purchase totals and changes in batch profit', [
      'Use purchase total when the AH quotes a combined price for the amount you need. Enter both the purchase quantity and the total cost. For example, 180 Wool Cloth might cost 3g14s11c together.',
      'The total takes priority only at that exact quantity. If the batch now needs 90 cloth, all 90 use the entered unit price. Update the quantity and total, or choose Clear purchase total. Snapshot and Auctionator imports update unit prices.'
    ]],
    ['Market snapshot, rulesets and factions', [
      'Use Market snapshot while away from the AH. Pick a US ruleset (Normal, PvP, Roleplay or Roleplay PvP) and Horde or Alliance. Each setup remembers its selection. Refresh fetches the latest available scan.',
      'Check scan time, lowest listing and listed units. Expand 7-day price history to see low and median asking prices. The feed updates roughly hourly. Estimated sales can include cancellations.',
      'Keep the rows you want checked, then Apply selected prices. Leave vendor purchases unchecked to keep those prices. If a quote is unavailable, price that item manually or use Auctionator.'
    ]],
    ['Auctionator shopping lists and Import AH prices', [
      'With Auctionator enabled, visit an auctioneer on the character whose market you want. The three pictures follow a Silk Reagent Bag from the game into the calculator.'
    ]],
    ['Profit, craft vs. buy and the shopping list', [
      'Show results collapses the editors. Edit inputs reopens them. Batch profit is sale proceeds after the AH cut, minus materials and other costs, assuming all units sell. Average profit per sale is your margin on one finished item. Sale price check shows break-even and any available market reference.',
      'Craft vs. buy compares both ways of obtaining a reagent for this batch. A manual source choice controls the shopping list even when the other choice is cheaper. A Buy or craft setup compares the finished item’s purchase and crafting costs.',
      'Shopping list shows how much to buy for the selected batch and which intermediate items to craft. Recipes run in whole crafts. Leftovers have zero resale value in the estimate. Maximum buy prices gives a ceiling for each material assuming every other price and source stays fixed.'
    ]],
    ['Batch planner and comparing shuffles', [
      'For a profit shuffle, open Batch planner and choose a maximum from 1 to 250 crafts. Under Available quantities and prices, add unit-price tiers manually or load AH tiers for the setup’s market. Tiers limit available stock and replace that material’s recipe price in the planner.',
      'Compare batch sizes finds the highest estimated total profit among the sizes it can supply. Inspect a batch to see purchases and craft steps, or record that batch in the sales ledger. Compare shuffles ranks saved profit setups by profit per finished item.'
    ]],
    ['Sales ledger and lost deposits', [
      'Record a crafted batch with its date, number of units, actual total cost and AH fee. When items sell, log how many sold and the price per item. For a lost deposit alone, enter zero units and the deposit amount.',
      'The ledger tracks unsold units and realized profit using the cost of units sold. Undo last entry corrects the latest sale or deposit. Delete batch removes the record after confirmation.'
    ]]
  ];
  const screenshots = [
    ['04-shopping-list','A Silk Reagent Bag shopping list and its six search results', '1. In Shopping, choose New List. Enter each item under Search Term and click Add To List. Include the bag, bolts and loose cloth so you can compare sourcing options. Use the magnifying glass beside the list name to scan them together.'],
    ['05-export-results','The Copy Text window with its header and copper prices', '2. Click Export Results at the bottom right and copy the whole block, including its Price and Name header. The Export button on the left shares the list of searches.'],
    ['06-import-preview','The calculator comparing current and imported unit prices', '3. Select your saved setup, open Import AH prices and paste. Review Current and Imported, then click Apply prices. Rows match recipe items by name, including nested materials. Missing or ambiguous rows keep their entered prices.']
  ];
  $('help-topics').innerHTML = topics.map(([title, paragraphs], index) =>
    '<details><summary>' + title + '</summary><div class="help-body">' +
    paragraphs.map(text => '<p>' + text + '</p>').join('') +
    (index === 5 ? screenshots.map(([file,alt,caption]) => {
      const url = 'assets/help/' + file + '.png';
      return '<figure><figcaption>' + caption + '</figcaption><a href="' + url + '" target="_blank" rel="noopener"><img loading="lazy" src="' + url + '" alt="' + alt + ' (open full size)"></a></figure>';
    }).join('') : '') + '</div></details>').join('');
  const search = $('help-search');
  function filterTopics() {
    const words = search.value.trim().toLowerCase().split(/\s+/);
    const sections = [...$('help-topics').children];
    for (const section of sections) section.hidden = !words.every(word => section.textContent.toLowerCase().includes(word));
    $('help-none').hidden = sections.some(section => !section.hidden);
  }
  search.oninput = filterTopics;
  function openHelp(auctionator = false) {
    search.value = '';
    filterTopics();
    for (const section of $('help-topics').children) section.open = false;
    $('help-replay').hidden = $('price-dialog').open;
    help.showModal();
    if (auctionator) {
      const section = $('help-topics').children[5];
      section.open = true;
      section.querySelector('summary').focus();
      section.scrollIntoView({block:'center'});
    } else {help.scrollTop = 0; search.focus();}
  }
  $('help-open').onclick = () => openHelp();
  $('import-help').onclick = () => openHelp(true);
  $('help-close').onclick = () => help.close();

  // Practice edits use the normal editor on a temporary copy of browser state.
  const layer = $('tour-layer'), tip = $('tour-tip'), next = $('tour-next');
  const bag = 'Woolen Reagent Bag';
  const prices = ['Price,Name','15000,Woolen Reagent Bag','500,Bolt of Woolen Cloth',
    '100,Wool Cloth','100,Fine Thread','10000,Cerulean Dye'].join('\n');
  const output = '#settings [data-field="output"]';
  const batch = '#settings [data-field="batch"]';
  const boltRecipe = () => {
    const bolt = active().ingredients.find(node => node.itemId === 2997);
    return bolt && document.querySelector('[data-recipe-for="' + bolt.id + '"]');
  };
  const steps = [
    {group:'Create a setup', target:'#new', title:'Start with a blank recipe', copy:'Click New setup. This practice run saves only if you choose to keep the bag at the end.'},
    {group:'Create a setup', target:output, title:'Choose the finished item', copy:'Type Woolen Reagent Bag and pick the bag from the suggestions, or use the example below.', action:'Use example item', run() {
      const field = document.querySelector(output);
      field.focus({preventScroll:true});
      field.value = bag;
      field.dispatchEvent(new Event('input',{bubbles:true}));
      field.blur();
    }},
    {group:'Build the recipe', target:'[data-recipe-for=""]', title:'Look up the bag recipe', copy:'Click Use Tailoring recipe to see how many bolts, thread and dye go into one bag.'},
    {group:'Build the recipe', target:'#lookup-apply', title:'Add the three reagents', copy:'Review the quantities above, then click Apply recipe to put them in your editor.'},
    {group:'Build the recipe', target:boltRecipe, title:'Can you make the bolts?', copy:'Click the recipe button on Bolt of Woolen Cloth. Adding its materials lets you compare buying bolts with making them.'},
    {group:'Build the recipe', target:'#lookup-apply', title:'Add the cloth', copy:'One bolt takes three Wool Cloth. Click Apply recipe to nest the cloth underneath the bolt.'},
    {group:'Set the quantity', target:batch, title:'How many bags?', copy:'Enter the number of crafts to price together. Try 5, then continue.', action:'Continue'},
    {group:'Price the batch', target:'#import-prices', title:'Bring in prices', copy:'Click Import AH prices. We’ll use a practice scan so you can try this without visiting an auctioneer.'},
    {group:'Price the batch', target:'#price-csv', title:'Try an Auctionator export', copy:'In game, copy Export Results from your shopping list. Here, use the practice scan below to fill the same box.',action:'Use practice scan',run() {
      $('price-csv').value = prices;
      $('price-csv').dispatchEvent(new Event('input',{bubbles:true}));
    }},
    {group:'Price the batch', target:'#apply-prices', title:'Review and apply', copy:'The preview pairs the bag’s sale price with each material’s buy price. Click Apply prices.'},
    {group:'Read the results', target:'#view', title:'See the batch', copy:'Click Show results to put profit, the shopping list and the craft steps together.'},
    {group:'Read the results', target:'#analysis .profit', title:'Your bag estimate', copy:'Batch profit covers every bag at the practice prices. The shopping list includes loose cloth because crafting bolts is cheaper. Keep the setup to try your own prices.',action:'Keep practice setup'}
  ];
  let original, index = -1, target, frame, transition;
  const current = () => steps[index];
  const findTarget = () => typeof current().target === 'function' ? current().target() : document.querySelector(current().target);
  function place() {
    if (!practicing) return;
    target = findTarget();
    if (!target) return;
    const anchor = target.getBoundingClientRect();
    let r = anchor;
    const list = $('item-suggestions');
    if (current().target === output && !list.hidden) {
      const options = list.getBoundingClientRect();
      const x = Math.min(anchor.left,options.left), y = Math.min(anchor.top,options.top);
      r = new DOMRect(x,y,Math.max(anchor.right,options.right)-x,Math.max(anchor.bottom,options.bottom)-y);
    }
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop || 0, left = viewport?.offsetLeft || 0;
    const width = viewport?.width || innerWidth, bottom = top + (viewport?.height || innerHeight);
    const h = tip.offsetHeight, w = tip.offsetWidth;
    const x = Math.max(left+8,Math.min(r.left,left+width-w-8));
    const below = bottom-r.bottom >= h+18 || r.top-top < h+18 && bottom-r.bottom >= r.top-top;
    const y = Math.max(top+6,Math.min(bottom-h-6,below ? r.bottom+14 : r.top-h-14));
    Object.assign($('tour-ring').style,{left:r.left-3+'px',top:r.top-3+'px',width:r.width+6+'px',height:r.height+6+'px'});
    Object.assign(tip.style,{left:x+'px',top:y+'px'});
    tip.dataset.side = below ? 'below' : 'above';
    tip.style.setProperty('--arrow',Math.max(12,Math.min(w-24,anchor.left+anchor.width/2-x-6))+'px');
  }
  function reposition() {
    cancelAnimationFrame(frame);
    if (practicing) frame = requestAnimationFrame(place);
  }
  new MutationObserver(reposition).observe($('item-suggestions'),{attributes:true,childList:true});
  function showStep() {
    const step = current();
    target = findTarget();
    if (!target) {finish(false);return;}
    const host = target.closest('dialog') || document.body;
    if (layer.parentElement !== host) host.append(layer);
    layer.hidden = false;
    layer.showPopover?.();
    $('tour-progress').textContent = 'Guided setup · ' + step.group;
    $('tour-title').textContent = step.title;
    $('tour-copy').textContent = step.copy;
    $('tour-pictures').hidden = step.target !== '#price-csv';
    next.hidden = !step.action;
    next.textContent = step.action || '';
    next.disabled = false;
    $('tour-exit').textContent = index === steps.length-1 ? 'Discard practice setup' : 'Exit walkthrough';
    target.setAttribute('aria-describedby','tour-title tour-copy');
    target.scrollIntoView({block:'center',behavior:'instant'});
    if (target.matches('button,input,textarea')) target.focus({preventScroll:true});
    else next.focus({preventScroll:true});
    place();
    reposition();
  }
  function advance() {
    target?.removeAttribute('aria-describedby');
    index++;
    showStep();
  }
  function start() {
    if (practicing) return;
    if (help.open) help.close();
    original = state;
    state = structuredClone(state);
    practicing = true;
    index = 0;
    showStep();
  }
  function finish(keep) {
    clearTimeout(transition);
    const draft = active();
    practicing = false;
    target?.removeAttribute('aria-describedby');
    layer.hidePopover?.();layer.hidden = true;document.body.append(layer);
    for (const id of ['recipe-dialog','price-dialog']) if ($(id).open) $(id).close();
    state = original;original = null;index = -1;
    if (keep) {
      draft.name = 'Practice · ' + bag;
      append(draft);
    } else render();
    (active() ? $('guide-open') : $('guide-start')).focus();
  }
  next.onclick = () => {
    if (!practicing) return;
    if (index === steps.length-1) {finish(true);return;}
    if (current().target === batch && !positive(active().batch)) {
      $('tour-copy').textContent = 'Enter a whole number of crafts greater than zero, then continue.';
      target.focus();return;
    }
    current().run?.();
    advance();
  };
  $('tour-pictures').onclick = () => {
    layer.hidePopover?.();
    layer.hidden = true;
    openHelp(true);
  };
  help.addEventListener('close', () => {
    if (practicing && current().target === '#price-csv') showStep();
  });
  $('tour-exit').onclick = () => finish(false);
  $('guide-start').onclick = $('guide-open').onclick = $('help-replay').onclick = start;
  function allowed(el) {
    return target?.contains(el) || tip.contains(el) || (current().target === output && $('item-suggestions').contains(el));
  }
  document.addEventListener('pointerdown', e => {
    if (practicing && !help.open && !allowed(e.target)) e.preventDefault();
  },true);
  document.addEventListener('click', e => {
    if (!practicing || help.open) return;
    if (!allowed(e.target)) {e.preventDefault();e.stopImmediatePropagation();return;}
    if (current().action || !target.contains(e.target)) return;
    const before = index;
    clearTimeout(transition);
    transition = setTimeout(() => {if (practicing && before === index) advance();},0);
  },true);
  document.addEventListener('keydown', e => {
    if (!practicing || help.open) return;
    if (e.key === 'Escape') {e.preventDefault();e.stopImmediatePropagation();finish(false);return;}
    if (e.key === 'Tab') {
      const controls = [findTarget(),next,$('tour-pictures'),$('tour-exit')].filter(el=>el && !el.hidden && el.matches('button,input,textarea'));
      const i = controls.indexOf(document.activeElement);
      e.preventDefault();controls[(i+(e.shiftKey?-1:1)+controls.length)%controls.length].focus({preventScroll:true});
    }
  },true);
  for (const event of ['resize','scroll']) {
    window.addEventListener(event,reposition,true);
    window.visualViewport?.addEventListener(event,reposition);
  }
  // Item selection rerenders the input, including when chosen with the keyboard.
  document.addEventListener('focusin',e=>{
    if (practicing && current().target === output && e.target.matches(output)) {
      target=e.target;
      target.setAttribute('aria-describedby','tour-title tour-copy');
      if (active().itemId === 253667) {
        clearTimeout(transition);
        transition = setTimeout(() => {
          if (practicing && current().target === output && active().itemId === 253667) advance();
        },0);
      }
      reposition();
    }
  });
})();
