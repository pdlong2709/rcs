import { useState } from "react";
import {
  Autocomplete,
  TextField,
  Button,
  Box,
  ToggleButtonGroup,
  CircularProgress,
  ToggleButton,
  Typography,
  Alert,
  Link,
} from "@mui/material";
import { toast } from "react-toastify"; // nếu bạn dùng toast để báo lỗi
import IconButton from "@mui/material/IconButton"; // Import từ @mui/material
import CloseIcon from "@mui/icons-material/Close";
import { useDropzone } from "react-dropzone";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Swal from "sweetalert2";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const EditBasic = ({
  carData,
  setCarData,
  saveCarData,
  loading,
  setLoading,
}) => {
  //style for dropzone
  const getDropzoneStyles = (hasError) => ({
    border: `2px dashed ${hasError ? "#f44336" : "#999"}`, // đỏ nếu lỗi, xám nếu không
    borderRadius: "8px",
    p: 3,
    textAlign: "center",
    cursor: "pointer",
    width: "250px",
    height: "200px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    "&:hover": {
      borderColor: hasError ? "#d32f2f" : "blue", // màu hover cũng thay theo
    },
  });

  const allowedExtensions = [".jpg", ".jpeg", ".png"];

  const [errors, setErrors] = useState({});

  const colors = [
    { label: "Trắng", value: "Trắng" },
    { label: "Đen", value: "Đen" },
    { label: "Xám", value: "Xám" },
    { label: "Bạc", value: "Bạc" },
    { label: "Đỏ", value: "Đỏ" },
    { label: "Xanh da trời", value: "Xanh da trời" },
    { label: "Nâu", value: "Nâu" },
    { label: "Xanh lá cây", value: "Xanh lá cây" },
    { label: "Be", value: "Be" },
    { label: "Vàng", value: "Vàng" },
    { label: "Cam", value: "Cam" },
    { label: "Tím", value: "Tím" },
  ];

  const handleDrop = (fileType, errorType) => async (acceptedFiles) => {
    const validFile = acceptedFiles.find((file) => {
      const fileExt = file.name
        .substring(file.name.lastIndexOf(".")) // Extract file extension
        .toLowerCase();
      return allowedExtensions.includes(fileExt); // Check if the extension is allowed
    });

    if (validFile) {
      setCarData((prev) => ({
        ...prev,
        [fileType]: validFile, // Update state with the selected file
      }));
      // Clear any previous error for this file type
      setErrors((prevErrors) => ({
        ...prevErrors,
        [errorType]: undefined, // Clear any previous error
      }));
    } else {
      const errorMessage = acceptedFiles.some(
        (file) => file.size > MAX_FILE_SIZE // Check if any file exceeds the max size
      )
        ? "File tải lên phải nhỏ hơn 5MB."
        : "File không hợp lệ! chỉ .jpg, .jpeg, .png được cho phép.";
      setErrors((prevErrors) => ({
        ...prevErrors,
        [errorType]: errorMessage,
      }));
      setCarData((prev) => ({
        ...prev,
        [fileType]: null, // Reset the file input if invalid
      }));
    }
  };

  //Functions to handle file drop
  const dropzoneImage = useDropzone({
    onDrop: handleDrop("image", "imageError"),
    multiple: false,
  });

  const validate = () => {
    const newErrors = {};

    if (!carData?.color) {
      newErrors.color = "Màu sắc không được để trống";
    }
    if (!carData?.image) {
      newErrors.imageError = "Ảnh xe không được để trống";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) toast.error("Vui nhập đủ thông tin");
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCarData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
    errors[name] &&
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: undefined,
      }));
  };

  const handleDeleteImage = async (fileType) => {
    setCarData((prev) => ({
      ...prev,
      [fileType]: null, // delete file from state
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
    <>
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          mb: 4,
          "& .MuiTextField-root": { m: 2, width: "50ch" },
        }}
        noValidate
        autoComplete="off"
      >
        <div
          className="flex-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {/* truong nhap ten xe */}
          <TextField
            fullWidth
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            disabled
            label="Tên Xe"
            name="name"
            value={carData?.name || ""}
            onChange={handleInputChange}
            error={!!errors.name}
            helperText={errors.name}
            margin="normal"
          />
          {/* truong nhap bien so xe */}
          <TextField
            fullWidth
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            disabled
            label="Biển Số"
            name="licensePlate"
            value={carData?.licensePlate || ""}
            onChange={handleInputChange}
            error={!!errors.licensePlate}
            helperText={errors.licensePlate}
            margin="normal"
          />

          {/* truong nhap thuong hieu xe */}
          <TextField
            fullWidth
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            disabled
            label="Hãng Xe"
            name="brand"
            value={carData?.brand || ""}
            onChange={handleInputChange}
            error={!!errors.brand}
            helperText={errors.brand}
            margin="normal"
          />

          {/* truong nhap mau xe */}
          <TextField
            fullWidth
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            disabled
            label="Mẫu Xe"
            name="model"
            value={carData?.model || ""}
            onChange={handleInputChange}
            error={!!errors.model}
            helperText={errors.model}
            margin="normal"
          />

          {/* truong nhap mau sac xe */}
          <Autocomplete
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            options={colors}
            value={carData?.color || ""}
            onChange={(event, newValue) => {
              setCarData((prev) => ({
                ...prev,
                color: newValue?.value || "",
              }));
              if (newValue?.value?.trim()) {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  color: undefined,
                }));
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Màu Sắc Xe"
                error={!!errors.color}
                helperText={errors.color}
              />
            )}
          />
          {/* truong nhap nam san xuat */}
          <TextField
            fullWidth
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            disabled
            label="Năm Sản Xuất Xe"
            name="productionYear"
            type="number"
            value={carData?.productionYear || ""}
            onChange={handleInputChange}
            error={!!errors.productionYear}
            helperText={errors.productionYear}
            margin="normal"
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
          />

          {/* truong nhap so cho ngoi */}
          <TextField
            fullWidth
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            disabled
            label="Số ghế"
            name="seats"
            type="number"
            value={carData?.seats || ""}
            onChange={handleInputChange}
            error={!!errors.seats}
            helperText={errors.seats}
            margin="normal"
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
          />

          {/* truong nhap loai nhien lieu */}
          <TextField
            fullWidth
            sx={{
              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "primary.main", // green color when shrink
              },
            }}
            disabled
            label="Loại nhiên liệu xe"
            name="fuel"
            type="text"
            value={carData?.fuel || ""}
            onChange={handleInputChange}
            error={!!errors.fuel}
            helperText={errors.fuel}
            margin="normal"
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
          />

          <ToggleButtonGroup
            disabled
            color="primary"
            value={carData?.transmission || "Manual"}
            exclusive
            aria-label="platform"
            onChange={(event, newValue) => {
              setCarData((prev) => ({
                ...prev,
                transmission: newValue || "Manual",
              }));
            }}
          >
            <ToggleButton
              value="Manual"
              sx={{ width: "15ch", mt: "15px", height: "56px" }}
            >
              Số sàn
            </ToggleButton>
            <ToggleButton
              value="Automatic"
              sx={{ width: "15ch", mt: "15px", mr: "25ch", height: "56px" }}
            >
              Số tự động
            </ToggleButton>
          </ToggleButtonGroup>
          <div>
            {carData?.image ? (
              <div style={{ position: "relative" }}>
                <img
                  src={
                    carData?.image instanceof File
                      ? URL.createObjectURL(carData.image)
                      : carData?.image?.url || carData?.image
                  }
                  alt="Car Front Preview"
                  style={{
                    width: "300px",
                    height: "250px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />

                <IconButton
                  onClick={() => handleDeleteImage("image")}
                  sx={{
                    position: "absolute",
                    top: 5,
                    right: 5,
                    background: "rgba(0,0,0,0.5)",
                    color: "white",
                    "&:hover": { background: "rgba(0,0,0,0.8)" },
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </div>
            ) : (
              <Box
                {...dropzoneImage.getRootProps()}
                sx={getDropzoneStyles(errors.imageError)}
              >
                <input {...dropzoneImage.getInputProps()} />
                <CloudUploadIcon sx={{ fontSize: 40, color: "#555" }} />
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Nhập ảnh xe
                </Typography>
                <Link
                  component="button"
                  variant="body2"
                  sx={{ color: "blue" }}
                  onClick={(e) => {
                    e.preventDefault(); // Ngăn hành vi mặc định
                  }}
                >
                  Chọn file
                </Link>
              </Box>
            )}
          </div>
        </div>
        {errors.imageError && (
          <Alert severity="error" sx={{ width: "100%", mt: 2 }}>
            {errors.imageError}
          </Alert>
        )}
        {/* buoc tiep theo */}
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
    </>
  );
};
