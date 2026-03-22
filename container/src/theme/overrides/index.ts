import inputs from './inputs';
import buttons from './buttons';
import table from './table';
import toolbar from './toolbar';
import multiselect from './multiselect';

const overrides = {
    ...inputs,
    ...buttons,
    ...table,
    ...toolbar,
    ...multiselect
};
export default overrides;
