import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Autoplay } from "swiper/modules";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export const EditCarDetail = ({ carData, images }) => {
  return (
    <Paper
      elevation={3}
      sx={{
        padding: 4,
        borderRadius: 4,
        backgroundColor: "#fdfdfd",
      }}
    >
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mb: 4,
        }}
        noValidate
        autoComplete="off"
      >
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 4,
            width: "80%",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontWeight: "bold",
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 1,
              textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
              mb: 2,
            }}
          >
            <DirectionsCarIcon fontSize="large" />
            Kiểm tra thông tin xe
          </Typography>
        </Box>
        {/* Layout mới bằng Flexbox */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 4,
            width: "80%",
          }}
        >
          {/* Cột trái: Tiền thuê theo ngày*/}
          <Box sx={{ flex: "1 1 45%", maxWidth: "50%" }}>
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation
              autoplay={{ delay: 3000 }}
            >
              {images.map((src, index) => {
                let imageSrc = "";

                if (src instanceof File || src instanceof Blob) {
                  imageSrc = URL.createObjectURL(src);
                } else if (typeof src === "string") {
                  imageSrc = src;
                }

                return (
                  <SwiperSlide key={index}>
                    <img
                      src={imageSrc}
                      alt={`Slide ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "305px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </Box>

          {/* Cột phải: Tiền đặt cọc*/}
          <Box sx={{ flex: "1 1 45%" }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                color: "seagreen",
                mb: 2,
                letterSpacing: 1,
                textTransform: "capitalize",
                textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
              }}
            >
              {carData?.brand || ""} {carData?.model || ""}
            </Typography>
            <Table aria-label="Thông tin xe" sx={{ mt: 2 }}>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Typography sx={{ fontWeight: 500, fontSize: 16 }}>
                      Số ghế:
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontSize: 16 }}>
                      {carData?.seats || ""}
                    </Typography>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Typography sx={{ fontWeight: 500, fontSize: 16 }}>
                      Giá thuê:
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        color: "red",
                        fontSize: 16,
                      }}
                    >
                      {carData?.basePrice
                        ? Number(carData?.basePrice).toLocaleString("vi-VN")
                        : ""}{" "}
                      VND/ngày
                    </Typography>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Typography sx={{ fontWeight: 500, fontSize: 16 }}>
                      Giá đặt cọc:
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        color: "red",
                        fontSize: 16,
                      }}
                    >
                      {carData?.deposit
                        ? Number(carData?.deposit).toLocaleString("vi-VN")
                        : ""}{" "}
                      VND/ngày
                    </Typography>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Typography sx={{ fontWeight: 500, fontSize: 16 }}>
                      Địa chỉ:
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      noWrap
                      sx={{
                        color: "primary.main",
                        fontSize: 16,
                        maxWidth: 250,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        fontWeight: 400,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <LocationOnIcon fontSize="small" />
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          carData?.address || ""
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {carData?.address || ""}
                      </a>
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};
