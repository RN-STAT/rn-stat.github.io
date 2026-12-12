/* FutureRN page logic, from design/FutureRN.dc.html */
DC.define('FutureRN', class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    let name = st.name;
    if (name === undefined) { try { name = window.localStorage.getItem('statrn-badge-name') || ''; } catch (e) { name = ''; } }
    const shown = name.trim();
    return {
      badgeName: shown,
      hasName: shown.length > 0,
      printBadge: () => { try { window.print(); } catch (e) {} },
      nameValue: name,
      nameSize: shown.length > 16 ? '17px' : shown.length > 10 ? '21px' : '26px',
      badgeAlt: shown ? 'A hospital ID badge that reads ' + shown + ', RN BSN' : 'A hospital ID badge with a blank name line and RN BSN in red',
      setName: (e) => { const v = e && e.target ? e.target.value.slice(0, 24) : ''; try { window.localStorage.setItem('statrn-badge-name', v); } catch (err) {} this.setState({ name: v }); }
    };
  }
});
