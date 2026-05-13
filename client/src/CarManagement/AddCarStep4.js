import { useState, useContext } from "react";
import axios from "axios";
import { CarFormContext } from "../contexts/CarFormContext";
import {
  Button,
  Container,
  Box,
  Typography,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Autoplay } from "swiper/modules";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

export const AddCarStep4 = () => {
  const { carData, setCurrentStep, additionsFunctions } =
    useContext(CarFormContext);

  const [loading, setLoading] = useState(false);

  const images = [
    carData.step2.imageFront || "",
    carData.step2.imageBack || "",
    carData.step2.imageLeft || "",
    carData.step2.imageRight || "",
  ];

  const handleSubmit = async () => {
    try {
      const data = new FormData();

      // chuyển từ boolean object => mảng string
      const selectAddition = Object.entries(additionsFunctions)
        .filter(([_, value]) => value)
        .map(([key]) => key);

      // thêm text data
      // data.append("carOwnerId", "68486834fa1fbaf7db4f8ba0");
      data.append("name", carData.step1.name);
      data.append("licensePlate", carData.step1.licensePlate);
      data.append("brand", carData.step1.brand?.value);
      data.append("productionYear", carData.step1.productionYear);
      data.append("transmission", carData.step1.transmission);
      data.append("color", carData.step1.color?.value);
      data.append("model", carData.step1.model?.value);
      data.append("seats", carData.step1.seats);
      data.append("fuel", carData.step1.fuel?.value);
      data.append("fuelConsumption", carData.step2.fuelConsumption);
      data.append("address", carData.step2.address);
      data.append("description", carData.step2.description);
      data.append("additionsFunctions", JSON.stringify(selectAddition));
      data.append("basePrice", parseInt(carData.step3.basePrice, 10));
      data.append("deposit", parseInt(carData.step3.deposit, 10));
      data.append("termOfUse", carData.step3.termOfUse);
      //Thêm ảnh
      data.append("image", carData.step1.image);
      data.append("imageFront", carData.step2.imageFront);
      data.append("imageBack", carData.step2.imageBack);
      data.append("imageLeft", carData.step2.imageLeft);
      data.append("imageRight", carData.step2.imageRight);

      // Gọi API
      await axios.post("http://localhost:9999/cars", data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      toast.success("Thêm xe thành công!");
      setCurrentStep((prevStep) => prevStep + 1);
    } catch (error) {
      const errMsg =
        error.response?.data?.message || "Đã xảy ra lỗi khi thêm xe";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  return (
    <>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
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
                Xem trước thông tin xe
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
                  {carData.step1.brand?.value || ""}{" "}
                  {carData.step1.model?.value || ""}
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
                          {carData.step1.seats || ""}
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
                          {carData.step3.basePrice
                            ? Number(carData.step3.basePrice).toLocaleString(
                                "vi-VN"
                              )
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
                          {carData.step3.deposit
                            ? Number(carData.step3.deposit).toLocaleString(
                                "vi-VN"
                              )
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
                            fontSize: 16,
                            maxWidth: 250,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            fontWeight: 400,
                          }}
                        >
                          {carData.step2.address || ""}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Box>
            </Box>

            {/* Nút chuyển tiếp và trở lại */}
            <Box
              sx={{
                width: "80%",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Button
                variant="contained"
                color="success"
                onClick={handlePrevStep}
                sx={{ mt: 4 }}
              >
                Trở lại
              </Button>
              <Button
                variant="contained"
                color="primary"
                disabled={loading}
                sx={{ mt: 4 }}
                onClick={(e) => {
                  Swal.fire({
                    title: "Thêm xe vào hệ thống",
                    text: "Bạn có chắc muốn thêm xe này vào hệ thống",
                    icon: "success",
                    showCancelButton: true,
                    confirmButtonText: "Đồng ý",
                    cancelButtonText: "Hủy",
                    customClass: {
                      cancelButton: "swal-cancel-button",
                      confirmButton: "swal-confirm-button",
                    },
                  }).then((result) => {
                    if (result.isConfirmed) {
                      setLoading(true);
                      handleSubmit(e); // Gọi hàm submit sau khi xác nhận
                    }
                  });
                }}
              >
                {loading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  "Thêm xe"
                )}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </>
  );
};
