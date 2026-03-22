import type { Itheme } from './tokens';

const styleConfigurator = (theme: Itheme): void => {
  const style = styleString(theme);
  const _sty = document.createElement('style');
  _sty.textContent = style;
  document.head.append(_sty);
};

const styleString = (theme: Itheme): string => `
  :root {
    --clr-primary: ${theme.colors.primary};
    --clr-secondary: ${theme.colors.secondary};
    --clr-background: ${theme.colors.background};
    --clr-surface: ${theme.colors.surface};
    --clr-text: ${theme.colors.text};
    --clr-error: ${theme.colors.error};
    --clr-warning: ${theme.colors.warning};
    --clr-success: ${theme.colors.success};
    --clr-gray: ${theme.colors.gray};

    --clr-input-label-expanded: ${theme.components.input.label.expanded};
    --clr-input-label-shrank: ${theme.components.input.label.shrank};

    --clr-button-disabled: ${theme.components.button.disabled};

    --clr-table-header: ${theme.components.table.header};

    --clr-card-red-border: ${theme.components.card.red.border};
    --clr-card-red-bg: ${theme.components.card.red.background};
  }
`;

export default styleConfigurator;
