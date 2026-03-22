import {
  MaterialReactTable,
  type MRT_ColumnDef,
  type MRT_Row,
  type MRT_DensityState,
} from 'material-react-table';

type TableProps<T extends Record<string, any>> = {
  columns: MRT_ColumnDef<T>[];
  data: T[];
  isLoading?: boolean;

  /* ===== Feature Toggles ===== */
  enableTopToolbar?: boolean;
  enableColumnFilters?: boolean;
  enableGlobalFilter?: boolean;
  enableColumnActions?: boolean;
  enableSorting?: boolean;
  enablePagination?: boolean;
  enableHiding?: boolean;
  enableColumnResizing?: boolean;
  enableDensityToggle?: boolean;
  enableFullScreenToggle?: boolean;

  /* ===== Density ===== */
  defaultDensity?: MRT_DensityState;

  /* ===== Pagination ===== */
  defaultPageSize?: number;
  pageSizeOptions?: number[];

  /* ===== Row Actions ===== */
  actionsColumnPosition?: 'first' | 'last';
  renderRowActions?: (row: T) => React.ReactNode;
};

function Table<T extends Record<string, any>>({
  columns,
  data,
  isLoading = false,

  enableTopToolbar = true,
  enableColumnFilters = false,
  enableGlobalFilter = false,
  enableColumnActions = false,
  enableSorting = true,
  enablePagination = true,
  enableHiding = false,
  enableColumnResizing = false,
  enableDensityToggle = false,
  enableFullScreenToggle = false,

  defaultDensity = 'compact',

  defaultPageSize = 10,
  pageSizeOptions = [10, 25, 50, 100],

  actionsColumnPosition = 'last',
  renderRowActions,
}: TableProps<T>) {
  return (
    <MaterialReactTable
      columns={columns}
      data={data}

      state={{ isLoading }}

      initialState={{
        density: defaultDensity,
        pagination: {
          pageIndex: 0,
          pageSize: defaultPageSize,
        },
      }}

      /* ===== Feature Toggles ===== */
      enableTopToolbar={enableTopToolbar}
      enableColumnFilters={enableColumnFilters}
      enableGlobalFilter={enableGlobalFilter}
      enableColumnActions={enableColumnActions}
      enableSorting={enableSorting}
      enablePagination={enablePagination}
      enableHiding={enableHiding}
      enableColumnResizing={enableColumnResizing}
      enableDensityToggle={enableDensityToggle}
      enableFullScreenToggle={enableFullScreenToggle}

      /* ===== Row Actions ===== */
      enableRowActions={!!renderRowActions}
      positionActionsColumn={actionsColumnPosition}
      renderRowActions={
        renderRowActions
          ? ({ row }: { row: MRT_Row<T> }) =>
            renderRowActions(row.original)
          : undefined
      }

      /* ===== Pagination Options ===== */
      muiPaginationProps={{
        rowsPerPageOptions: pageSizeOptions,
        showFirstButton: true,
        showLastButton: true,
      }}
    />
  );
}

export default Table;