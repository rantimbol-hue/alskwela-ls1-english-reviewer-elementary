/* Original visual renditions of the foundation stimuli. The same geometry is
   used in the quiz and in the report. Coordinates start at the top left. */
globalThis.ls1EnglishFigures = (() => {
  const ink = '#182837';
  const blue = '#246782';
  const pale = '#e9f2f7';
  const red = '#ad2031';
  const white = '#ffffff';
  const width = 320;

  function figure(height, description, draw) {
    return {width, height, description, draw};
  }

  function barChart(title, unit, rows, maximum) {
    const description = title + '. ' + rows.map(([label, value]) =>
      label + ', ' + value + ' ' + unit.toLowerCase()).join('; ') + '.';
    return figure(57 + 29 * rows.length, description, ({box, label}) => {
      label(title, 14, 23, 17, true);
      label(unit, 14, 41, 11);
      rows.forEach(([name, value], index) => {
        const y = 50 + index * 29;
        const length = 160 * value / maximum;
        box(104, y, length, 18, blue);
        label(name, 14, y + 14, 13);
        label(String(value), 110 + length, y + 14, 13, true);
      });
    });
  }

  function table(title, columns, headers, rows, note = '') {
    const description = title + '. ' + rows.map(row =>
      row.map((value, j) => headers[j] + ': ' + value).join(', ')).join('; ') +
      '.' + (note ? ' ' + note : '');
    return figure(64 + 28 * rows.length + (note ? 20 : 0), description, ({box, label}) => {
      label(title, 14, 23, 17, true);
      [headers, ...rows].forEach((row, i) => {
        const y = 35 + 28 * i;
        box(12, y, 296, 27, i === 0 ? '#d4e7f1' : i % 2 ? '#f4f8fb' : pale);
        row.forEach((value, j) => label(String(value), columns[j], y + 18, 13, i === 0));
      });
      if (note) label(note, 14, 46 + 28 * (rows.length + 1), 11);
    });
  }

  return new Map([
    ['LS1E-ELEM-027', figure(136, 'A poster with a small heading, Reading Day, beneath a large decorative picture. The details say Community Learning Center.', ({box, label}) => {
      box(12, 10, 296, 116, pale);
      box(18, 16, 284, 16, '#8dc4cc');
      box(18, 32, 284, 46, blue);
      box(79, 38, 79, 30, '#fff1b4');
      box(163, 38, 79, 30, '#fff1b4');
      box(92, 47, 52, 2, '#ba914d');
      box(92, 56, 42, 2, '#ba914d');
      box(176, 47, 52, 2, '#ba914d');
      box(176, 56, 42, 2, '#ba914d');
      box(18, 78, 284, 10, '#e4a538');
      label('Reading Day', 26, 101, 10, true);
      label('Community Learning Center', 26, 118, 13);
    })],
    ['LS1E-ELEM-028', figure(178, 'Refillable Water Containers, a pictograph of 40 families. Each square represents one family. There are 25 filled squares. The legend says filled squares mean Uses refillable containers. There are 15 outlined squares. The legend says outlined squares mean Does not use refillable containers.', ({box, label}) => {
      label('Refillable Water Containers', 14, 23, 17, true);
      label('Each square represents one family.', 14, 41, 11);
      function tile(x, y, filled) {
        box(x, y, 15, 15, blue);
        if (!filled) box(x + 2, y + 2, 11, 11, white);
      }
      for (let i = 0; i < 40; i++) {
        tile(15 + (i % 10) * 22, 50 + Math.floor(i / 10) * 19, i < 25);
      }
      tile(15, 132, true);
      label('Uses refillable containers', 38, 144, 12);
      tile(15, 153, false);
      label('Does not use refillable containers', 38, 165, 12);
    })],
    ['LS1E-ELEM-040', table('Learning Center Absences', [22, 115, 218],
      ['Record', 'Rainy day', 'Dry day'],
      [[1, 14, 5], [2, 12, 4], [3, 13, 6]])],
    ['LS1E-ELEM-057', figure(118, 'A safety poster with a large red exclamation mark and the bold heading Caution. The smaller line reads Wet floor. Walk slowly.', ({box, label}) => {
      box(12, 10, 296, 98, '#fff1e5');
      box(22, 22, 50, 50, red);
      box(44, 30, 6, 22, white);
      box(44, 57, 6, 6, white);
      label('CAUTION', 86, 54, 24, true, ink);
      label('Wet floor. Walk slowly.', 22, 94, 14);
    })],
    ['LS1E-ELEM-058', barChart('Travel to the Learning Center', 'Number of learners',
      [['Walking', 10], ['Bicycle', 8], ['Motorcycle', 12]], 12)],
    ['LS1E-ELEM-070', table('School Garden Seedlings', [22, 126, 233],
      ['Plot', 'At start', 'Survived'],
      [['Shaded', 20, 18], ['Sunny', 20, 10]],
      'The two plots received different amounts of water.')],
    ['LS1E-ELEM-087', figure(140, 'A school poster titled Family Reading Day. The main text says Bring a favorite story at the School Reading Corner. The event date, 18 September, is in small type at the bottom.', ({box, label}) => {
      box(12, 10, 296, 120, pale);
      box(12, 10, 296, 45, blue);
      label('Family Reading Day', 24, 40, 23, true, white);
      label('Bring a favorite story', 24, 79, 17, true);
      label('School Reading Corner', 24, 101, 14);
      label('18 September', 24, 119, 9);
    })],
    ['LS1E-ELEM-088', barChart('Daily Reading Time', 'Minutes',
      [['Monday', 20], ['Tuesday', 15], ['Wednesday', 30], ['Thursday', 25]], 30)],
  ]);
})();
