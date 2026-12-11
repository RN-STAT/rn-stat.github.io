/* Pathopharm page logic, from design/Pathopharm.dc.html */
DC.define('Pathopharm', class Component extends DCLogic {
  renderVals() {
    return {
      openPatho: () => { try { window.localStorage.setItem('statrn-course', 'Pathophysiology'); } catch (e) {} }
    };
  }
});
