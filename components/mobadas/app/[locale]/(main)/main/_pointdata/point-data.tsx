'use client';

/*
note: 一旦Dialogはコメントアウト。今後必要になったら復活させる。(※1)
*/

import React from 'react';
import { 
  Box, 
  Stack,  
  CircularProgress, 
  Typography, 
  Table, 
  TableBody, 
  TableRow, 
  TableCell,
  // ※1
  // Button, 
  // Dialog, 
  // DialogContent 
} from '@mui/material';
import { usePointStore } from "@/store/usePointStore";
import { StorageImage } from '@aws-amplify/ui-react-storage';
import { useTranslations} from 'next-intl';

export default function PointData() {
  // ※1
  // const [openDialog, setOpenDialog] = useState(false);
  const pointSelected = usePointStore((state) => state.pointSelected);
  const t = useTranslations("PointData");

  return (
    <Box 
      sx={{ 
        overflow: "hidden",
        padding: 1, 
        }}
      >
      {pointSelected && (
        <>
        <Stack>
          <Box
            sx={{
              userSelect: "none", // Prevents text/image selection
              WebkitUserDrag: "none", // Prevents drag on Webkit browsers
              MozUserSelect: "none", // Prevents selection on Firefox
              msUserSelect: "none", // Prevents selection on IE/Edge
            }}
            onDragStart={(e) => e.preventDefault()} // Prevents drag event
          >
            <StorageImage 
              alt="photo" 
              path={"points/matsue/photos/" + pointSelected.properties?.Name} 
              style={{ maxWidth: "100%", maxHeight: "100%" }} 
              loadingElement={<CircularProgress color="primary" size={24} />}
              draggable={false} // Prevents drag on image
            />
          </Box>
            {/* ※1 */}
            {/* <Box sx={{ display: "flex", justifyContent: "flex-end"}}>
              <Button
                onClick={() => setOpenDialog(true)}
                sx={{
                  textAlign: "left",
                  bgcolor: "transparent",
                  "&:hover": { bgcolor: "action.hover" },
                }}
                disableRipple
                disableElevation
              >
                View Full Image
              </Button>
            </Box> */}

          <Box
            sx={{
              width: "100%",
              p: 1,
            }}
          >
            <Typography
              variant="subtitle1"
              gutterBottom
              sx={{
              flex: "none",
              mb: 1,
              // background: "white",
              zIndex: 1,
              }}
            >
              {t('attribute')}
            </Typography>
            <Box
              sx={{
                flex: 1,
                overflowY: "auto",
              }}
            >
              <Table size="small" stickyHeader>
                <TableBody>
                  {Object.entries(pointSelected.properties).map(([k, v]) => (
                    <TableRow key={k}>
                      <TableCell>{k}</TableCell>
                      <TableCell>{v?.toString?.() ?? ""}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Box>
        </Stack>

        {/* ※1 */}
        {/* <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          maxWidth="lg"
          fullWidth
        >
            <DialogContent
            sx={{
              p: 0,
              bgcolor: "background.default",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "80vh",
            }}
            >
            <StorageImage 
              alt="photo" 
              path={"points/250616_matsue/photos/" + pointSelected.properties?.Name} 
              style={{
              maxWidth: "100%",
              maxHeight: "80vh",
              width: "auto",
              height: "auto",
              display: "block",
              margin: "auto",
              }}
            />
            </DialogContent>
        </Dialog> */}

        </>
      )}
    </Box>
  );
}


