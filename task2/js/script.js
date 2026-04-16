   const data = Array.from({length: 12}, (_, i) => ({
      id: i + 1,
      label: 'Element ' + (i + 1),
      zone: Math.floor(i / 4) + 1
    }));

    let dragged = null;

    function makeChip(d) {
      const c = document.createElement('div');
      c.className = 'chip';
      c.draggable = true;
      c.dataset.zone = d.zone;
      c.textContent = d.label;
      c.addEventListener('dragstart', () => {
        dragged = c;
        setTimeout(() => c.classList.add('dragging'), 0);
      });
      c.addEventListener('dragend', () => {
        c.classList.remove('dragging');
        dragged = null;
      });
      return c;
    }

    function init() {
      ['pool', 'zb1', 'zb2', 'zb3'].forEach(id => document.getElementById(id).innerHTML = '');
      data.forEach(d => document.getElementById('pool').appendChild(makeChip(d)));
    }

    document.querySelectorAll('.zone').forEach(zone => {
      const zid = parseInt(zone.dataset.zone);
      zone.addEventListener('dragover', e => {
        e.preventDefault();
        if (!dragged) return;

      });
      zone.addEventListener('dragleave', () => {});
      zone.addEventListener('drop', e => {
        e.preventDefault();
        if (!dragged || parseInt(dragged.dataset.zone) !== zid) return;
        document.getElementById('zb' + zid).appendChild(dragged);
      });
    });

    init();