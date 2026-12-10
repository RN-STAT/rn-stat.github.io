/* About page logic, from design/About.dc.html */
DC.define('About', class Component extends DCLogic {
  componentDidMount() {
    let r = null; try { r = window.localStorage.getItem('statrn-report'); if (r) window.localStorage.removeItem('statrn-report'); } catch (e) {}
    if (r) setTimeout(() => { try { const t = document.getElementById('fb-msg'); const ty = document.getElementById('fb-type'); if (ty) ty.selectedIndex = 0; if (t) { t.value = r; t.focus(); } const f = document.getElementById('feedback'); if (f) f.scrollIntoView(); } catch (e) {} }, 300);
  }
  renderVals() {
    const st = this.state || {};
    return {
      accent: this.props.accent ?? '#C8102E',
      fbOpen: !st.fbDone, fbDone: !!st.fbDone,
      sendFb: () => { let msg = ''; try { msg = document.getElementById('fb-msg').value.trim(); } catch (e) {} if (!msg) { try { document.getElementById('fb-msg').focus(); } catch (e) {} return; } this.setState({ fbDone: true }); }
    };
  }
});
