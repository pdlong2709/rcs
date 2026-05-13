import { useState, useContext } from "react";
import { CarFormContext } from "../contexts/CarFormContext";
import { TextField, Button, Container, Box } from "@mui/material";
import { toast } from "react-toastify";

export const AddCarStep3 = () => {
  const { carData, updateStepData, setCurrentStep } =
    useContext(CarFormContext);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState(carData.step3);

  const validate = () => {
    const newErrors = {};
    if (!formData.basePrice)
      newErrors.basePrice = "Vui lòng nhập giá thuê theo ngày";
    if (!formData.deposit) newErrors.deposit = "Vui lòng nhập tiền đặt cọc";
    if (!formData.termOfUse)
      newErrors.termOfUse = "Vui lòng nhập những điều lưu ý khi sử dụng xe";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) toast.error("Vui nhập đủ thông tin");

    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
    errors[name] &&
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: undefined,
      }));
  };

  const handleNextStep = () => {
    if (!validate()) {
      return;
    }
    updateStepData("step3", formData);
    setCurrentStep((prevStep) => prevStep + 1);
    toast.success("Chuyển bước tiếp theo!");
  };

  const formatCurrency = (value) => {
    if (!value) return "";
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handlePrevStep = () => {
    updateStepData("step3", formData);
    setCurrentStep((prevStep) => prevStep - 1);
  };

  return (
    <>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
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
            {/* Cột trái: Tiền thuê theo ngày*/}
            <Box sx={{ flex: "1 1 45%" }}>
              <TextField
                fullWidth
                label="Giá thuê theo ngày"
                name="basePrice"
                placeholder="Nhập theo đơn vị VND"
                value={formatCurrency(formData.basePrice)}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9]/g, ""); // Chỉ giữ số
                  setFormData((prev) => ({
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
                value={formatCurrency(formData.deposit)}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9]/g, ""); // Chỉ giữ số
                  setFormData((prev) => ({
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
                value={formData.termOfUse || ""}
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
              onClick={handleNextStep}
              sx={{ mt: 4 }}
            >
              Tiếp Theo
            </Button>
          </Box>
        </Box>
      </Container>
    </>
  );
};
