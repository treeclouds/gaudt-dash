import React, { useEffect, useState, useRef } from "react";
import { MenuItem, Menu, Tooltip, Box, Typography } from "@mui/material";
import { useTheme, alpha} from '@mui/material/styles';
import { DataGrid, GridColDef, GridRowSelectionModel, GridRowId, ExportCsv, Toolbar, ToolbarButton, } from '@mui/x-data-grid';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { useTranslations} from 'next-intl';

type Props = {
  columnNames: string[];
  values: (number | string)[][];
  selectedMarkerIdx?: number | null;
  setSelectedMarkerIdx?: (idx: number | null) => void;
};

function CustomToolbar() {
  return (
    <Toolbar>
      <ExportMenu />
    </Toolbar>
  );
}

function ExportMenu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <React.Fragment>
      <Tooltip title="Export">
        <ToolbarButton
          ref={triggerRef}
          id="export-menu-trigger"
          aria-controls="export-menu"
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          onClick={() => setOpen(true)}
        >
          <FileDownloadIcon fontSize="small" />
        </ToolbarButton>
      </Tooltip>
      <Menu
        id="export-menu"
        anchorEl={triggerRef.current}
        open={open}
        onClose={() => setOpen(false)}
        MenuListProps={{
          'aria-labelledby': 'export-menu-trigger',
        }}
      >
        <ExportCsv render={<MenuItem />}>Download as CSV</ExportCsv>
      </Menu>
    </React.Fragment>
  );
}

export default function CustomTable({ columnNames, values, selectedMarkerIdx, setSelectedMarkerIdx }: Props) {
  const t = useTranslations('ChartTable');
  const theme = useTheme();

  const columnWidths = [60, 120, 120, ...Array(columnNames.length - 3).fill(120)];

  const columns: GridColDef[] = columnNames.map((name, colIdx) => ({
    field: `col${colIdx}`,
    headerName: name,
    flex: 1,
    minWidth: columnWidths[colIdx] ?? 100, // 指定がなければ100px
    width: columnWidths[colIdx] ?? 100,
  }));

  const rows = values.map((row, rowIdx) => {
    const rowData: { [key: string]: number | string } = {};
    row.forEach((cell, colIdx) => {
      rowData[`col${colIdx}`] = cell;
    });
    return { id: rowIdx, ...rowData };
  });

  const [selectedRow, setSelectedRow] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set(),
  });
  const handleSelectionChange = (newSelection: GridRowSelectionModel) => {
    // 選択されたIDのリストを設定
    setSelectedRow(newSelection);
    
    if (!setSelectedMarkerIdx) return;

    const selectedIds: GridRowId[] = Array.from(newSelection.ids);
    setSelectedMarkerIdx(selectedIds.length > 0 ? Number(selectedIds[0]) : null);

  };

  useEffect(() => {
    // 初期選択状態を設定
    if (selectedMarkerIdx !== null) {
      const id: GridRowId = Number(selectedMarkerIdx);
      setSelectedRow({
          type: 'include',
          ids: new Set([id]),
        });
    } else {
      setSelectedRow({
          type: 'include',
          ids: new Set(),
        });
    }
  }, [selectedMarkerIdx]);

  const paginationModel = { page: 0, pageSize: 100 };


  return (
    <Box sx={{ width: '100%' }}>
      {values.length === 0 && (
        <Box
          sx={{
            position: "absolute",
            top: 50,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: alpha(theme.palette.background.paper, 0.7),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            {t('notSelected')}
          </Typography>
        </Box>
      )}

      {values.length > 0 && (
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[25, 50, 100]}
          sx={{
            border: 0,
          }}
          onRowSelectionModelChange={(selection: GridRowSelectionModel) => {
            handleSelectionChange(selection);
          }}
          rowSelectionModel={selectedRow}
          slots={{ toolbar: CustomToolbar }}
          showToolbar
        />)}

    </Box>
  );
}
