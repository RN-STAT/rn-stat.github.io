/* Donate page logic, from design/Donate.dc.html */
DC.define('Donate', class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const amount = st.amount ?? 5;
    const monthly = !!st.monthly;
    const accent = this.props.accent ?? '#C8102E';
    const base = 'min-height: 56px; border-radius: 10px; font: inherit; font-size: 18px; font-weight: 600; cursor: pointer; ';
    const amounts = [3, 5, 10].map((n) => ({
      label: '$' + n,
      selected: n === amount,
      style: base + (n === amount
        ? 'border: 2px solid #0F1B2D; background: #0F1B2D; color: #FFFFFF'
        : 'border: 1px solid #C5CCD6; background: #FFFFFF; color: #0F1B2D'),
      pick: () => this.setState({ amount: n })
    }));
    const tab = 'flex: 1; min-height: 44px; border: 0; border-radius: 8px; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; ';
    const on = tab + 'background: #FFFFFF; color: #0F1B2D; box-shadow: 0 1px 3px rgba(15,27,45,0.15)';
    const off = tab + 'background: transparent; color: #5B6676';
    return {
      accent,
      amounts,
      isOnce: !monthly,
      isMonthly: monthly,
      onceStyle: monthly ? off : on,
      monthlyStyle: monthly ? on : off,
      pickOnce: () => this.setState({ monthly: false }),
      pickMonthly: () => this.setState({ monthly: true }),
      ctaLabel: 'Donate $' + amount + (monthly ? ' a month' : '')
    };
  }
});
