import { useState } from "react";
import { Box, TextField, Button, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

export const EditPricing = ({
  carData,
  setCarData,
  saveCarData,
  loading,
  setLoading,
}) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!carData?.basePrice)
      newErrors.basePrice = "Vui lòng nhập giá thuê theo ngày";
    if (!carData?.deposit) newErrors.deposit = "Vui lòng nhập tiền đặt cọc";
    if (!carData?.termOfUse)
      newErrors.termOfUse = "Vui lòng nhập những điều lưu ý khi sử dụng xe";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) toast.error("Vui nhập đủ thông tin");

    return Object.keys(newErrors).length === 0;
  };

  const formatCurrency = (value) => {
    if (!value) return "";
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCarData((prevCarData) => ({
      ...prevCarData,
      [name]: value,
    }));
    errors[name] &&
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: undefined,
      }));
  };

  const handleSaveCarData = async () => {
    if (!validate()) {
      setLoading(false);
      return;
    }
    saveCarData();
  };

  return (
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
        {/* Tiền thuê theo ngày*/}
        <Box sx={{ flex: "1 1 45%" }}>
          <TextField
            fullWidth
            label="Giá thuê theo ngày"
            name="basePrice"
            placeholder="Nhập theo đơn vị VND"
            value={formatCurrency(carData?.basePrice)}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^0-9]/g, ""); // Chỉ giữ số
              setCarData((prev) => ({
                ...prev,
                basePrice: raw ? Number(raw) : 0,
              }));
            }}
            error={!!errors.basePrice}
            helperText={errors.basePrice}
            margin="normal"
            type="text"
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main",
              },
              "& input": {
                color: "red", // Cho màu đỏ như bạn yêu cầu
                fontWeight: 500,
              },
              mb: "20px",
            }}
          />
          <TextField
            fullWidth
            label="Giá tiền đặt cọc"
            name="deposit"
            placeholder="Nhập theo đơn vị VND"
            value={formatCurrency(carData?.deposit)}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^0-9]/g, ""); // Chỉ giữ số
              setCarData((prev) => ({
                ...prev,
                deposit: raw ? Number(raw) : 0,
              }));
            }}
            error={!!errors.deposit}
            helperText={errors.deposit}
            margin="normal"
            type="text"
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main",
              },
              "& input": {
                color: "red", // Cho màu đỏ như bạn yêu cầu
                fontWeight: 500,
              },
            }}
          />
        </Box>

        {/* Cột phải: Tiền đặt cọc*/}
        <Box sx={{ flex: "1 1 45%" }}>
          <TextField
            placeholder="Ví dụ không được đem theo chó mèo, hút thuốc ..."
            label="Những điều lưu ý khi sử dụng xe"
            multiline
            name="termOfUse"
            onChange={handleInputChange}
            error={!!errors.termOfUse}
            helperText={errors.termOfUse}
            value={carData?.termOfUse || ""}
            rows={5}
            fullWidth
            margin="normal"
            sx={{
              backgroundColor: "white",
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main",
              },
            }}
          />
        </Box>

        {/* Nút chuyển tiếp và trở lại */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: 2, // hoặc spacing khác như 3, 4...
          }}
        >
          <Button variant="contained" color="success" sx={{ mt: 4 }}>
            Trở lại
          </Button>
          <Button
            variant="contained"
            color="primary"
            disabled={loading}
            sx={{ mt: 4 }}
            onClick={(e) => {
              Swal.fire({
                title: "Lưu xe vào hệ thống",
                text: "Bạn có chắc muốn lưu xe này vào hệ thống",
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
                  handleSaveCarData(e); // Gọi hàm submit sau khi xác nhận
                }
              });
            }}
          >
            {loading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "Xác nhận"
            )}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
