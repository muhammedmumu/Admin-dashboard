import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box } from '@mui/material';

const DataTable = ({
  rows = [],
  columns = [],
  pageSize = 5,
  autoHeight = true,
  loading = false,
  checkboxSelection = false,
}) => {
  return (
    <Box sx={{ width: '100%', minHeight: 400 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { pageSize: pageSize, page: 0 },
          },
        }}
        pageSizeOptions={[5, 10, 25]}
        autoHeight={autoHeight}
        disableRowSelectionOnClick
        loading={loading}
        checkboxSelection={checkboxSelection}
      />
    </Box>
  );
};

export default DataTable;
