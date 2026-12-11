// The printed figures and the bars come from one historical snapshot.
export function charts(body, data) {
  function rate(n) {
    if (!Number.isFinite(n) || n < 0 || n > 100) throw Error('Invalid percentage '+n);
    return n+'%';
  }
  return body.replace(/<!-- chart (\w+) -->/g, (_, key) => {
    const {title, rows, sources, note} = data.charts[key];
    const links = Object.entries(sources).map(([label, url]) => {
      if (new URL(url).protocol !== 'https:') throw Error('Invalid chart source');
      return '<a href="'+url+'">'+label+'</a>';
    });
    if (!links.length || !rows.length) throw Error('Missing chart data for '+key);
    const bars = rows.map(({group,name,definition,rate:value,league,approximate}) => {
      const section = group ? '<h6>'+group+'</h6>' : '';
      const avg = league == null ? '' : '<b class="lg" style="left:'+rate(league)+'"></b>';
      const text = league == null ? '' : ' · League '+rate(league);
      const gap = league == null ? null : Math.round((value-league)*10)/10;
      const comparison = gap == null ? '' : '<span class="bar-gap">'+
        (gap === 0 ? 'Level with league' : Math.abs(gap)+' pts '+(gap>0?'above':'below')+' league')+'</span>';
      return section+'<div class="bar-row"><span class="bl">'+name+'<small>'+definition+text+
        '</small>'+comparison+'</span><span class="bt"><i style="width:'+rate(value)+'"></i>'+avg+
        '</span><span class="bv">'+(approximate?'~':'')+rate(value)+'</span></div>';
    });
    return `<figure class="barfig"><figcaption>${title}, through Week ${data.throughWeek} of ${data.season}</figcaption>
      <div class="bars">${bars.join('')}</div>
      <p class="bar-key"><span class="k1"></span>Ravens <span class="k2"></span>League average</p>
      <p class="note">${note}</p><details class="note"><summary>Data and sources · ${data.edition}</summary>
      <p>${data.provenance}</p><p>Live trackers · ${links.join(' · ')}</p>
      ${rows.map(r=>r.name+' · '+rate(r.rate)).join('<br>')}</details></figure>`;
  });
}
