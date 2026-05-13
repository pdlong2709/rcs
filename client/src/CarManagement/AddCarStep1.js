import { useState, useContext, useEffect } from "react";
import { CarFormContext } from "../contexts/CarFormContext";
import axios from "axios";
import {
  Autocomplete,
  TextField,
  Button,
  Container,
  Box,
  ToggleButtonGroup,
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
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const AddCarStep1 = () => {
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

  const { carData, updateStepData, setCurrentStep } =
    useContext(CarFormContext);

  const [errors, setErrors] = useState({});

  const [brandModel, setBrandModel] = useState([]);
  const [brands, setBrands] = useState([]);
  const [formData, setFormData] = useState(carData.step1);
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

  const fuels = [
    { label: "Xăng", value: "Xăng" },
    { label: "Dầu", value: "Dầu" },
    { label: "Điện", value: "Điện" },
    { label: "Xăng và dầu", value: "Xăng và dầu" },
  ];

  useEffect(() => {
    axios.get("/database.json").then((response) => {
      const data = response.data.Brand_and_Model;
      setBrandModel(data);
      const uniqueBrands = Array.from(
        new Set(data.map((item) => item.Brand))
      ).map((brand) => ({ label: brand, value: brand }));
      setBrands(uniqueBrands);
    });
  }, []);

  const filterModelsByBrand = (brand) => {
    return brandModel
      .filter((item) => item.Brand === brand)
      .map((item) => ({
        label: item.Model,
        value: item.Model,
      }));
  };

  const handleDrop = (fileType, errorType) => async (acceptedFiles) => {
    const validFile = acceptedFiles.find((file) => {
      const fileExt = file.name
        .substring(file.name.lastIndexOf(".")) // Extract file extension
        .toLowerCase();
      return allowedExtensions.includes(fileExt); // Check if the extension is allowed
    });

    if (validFile) {
      setFormData((prev) => ({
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
      setFormData((prev) => ({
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

    if (!formData.name || !formData.name.trim()) {
      newErrors.name = "Tên xe không được để trống";
    }
    if (!formData.brand || !formData.brand.value?.trim()) {
      newErrors.brand = "Hãng xe không được để trống";
    }
    if (!formData.model || !formData.model.value?.trim()) {
      newErrors.model = "Mẫu xe không được sé trống";
    }
    if (!formData.color || !formData.color.value?.trim()) {
      newErrors.color = "Màu sắc không được để trống";
    }
    if (!formData.productionYear || isNaN(formData.productionYear)) {
      newErrors.productionYear = "Năm Sản xuất không hợp lệ";
    } else if (
      formData.productionYear < 1900 ||
      formData.productionYear > new Date().getFullYear()
    ) {
      newErrors.productionYear = "Năm sản xuất phải từ 1900 đến năm hiện tại";
    }
    if (!formData.seats || isNaN(formData.seats)) {
      newErrors.seats = "Số ghế không hợp lệ";
    } else if (
      formData.seats !== "4" &&
      formData.seats !== "5" &&
      formData.seats !== "7"
    ) {
      newErrors.seats = "Số ghế phải là 4, 5 hoặc 7";
    }
    if (!formData.fuel || !formData.fuel.value?.trim()) {
      newErrors.fuel = "Loại nhiên liệu không được để trống";
    }
    if (!formData.image) {
      newErrors.imageError = "Ảnh xe không được để trống";
    }

    if (!formData.licensePlate?.trim()) {
      newErrors.licensePlate = "Biển số không được để trống";
    } else {
      const platePattern = /^\d{2}[A-Z]-\d{5}$/;
      if (!platePattern.test(formData.licensePlate.trim())) {
        newErrors.licensePlate = "Biển số phải theo định dạng như 30A-12345";
      }
    }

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

  const handleDeleteImage = async (fileType) => {
    setFormData((prev) => ({
      ...prev,
      [fileType]: null, // delete file from state
    }));
  };

  const handleNextStep = async () => {
    if (!validate()) return;

    try {
      const res = await axios.get(
        `http://localhost:9999/cars/checkLicensePlate`,
        { params: { licensePlate: formData.licensePlate } }
      );

      if (res.data.exists) {
        toast.warn("Biển số xe đã tồn tại!");
        return;
      }

      updateStepData("step1", formData);
      setCurrentStep((prev) => prev + 1);
      toast.success("Chuyển bước thành công!");
    } catch (error) {
      toast.error("Đã xảy ra lỗi khi kiểm tra biển số!");
    }
  };

  return (
    <>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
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
              label="Tên Xe"
              name="name"
              value={formData.name || ""}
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
              label="Biển Số"
              name="licensePlate"
              value={formData.licensePlate || ""}
              onChange={handleInputChange}
              error={!!errors.licensePlate}
              helperText={errors.licensePlate}
              margin="normal"
            />

            {/* truong nhap thuong hieu xe */}
            <Autocomplete
              sx={{
                "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                  color: "primary.main", // green color when shrink
                },
              }}
              options={brands}
              value={formData.brand || ""}
              onChange={(event, newValue) => {
                setFormData((prev) => ({
                  ...prev,
                  brand: newValue || "",
                  model: "",
                }));
                if (newValue?.value?.trim()) {
                  setErrors((prevErrors) => ({
                    ...prevErrors,
                    brand: undefined,
                  }));
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Hãng Xe"
                  error={!!errors.brand}
                  helperText={errors.brand}
                />
              )}
            />
            {/* truong nhap mau xe */}
            <Autocomplete
              sx={{
                "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                  color: "primary.main", // green color when shrink
                },
              }}
              options={filterModelsByBrand(formData.brand?.value) || []}
              value={formData.model || ""}
              onChange={(event, newValue) => {
                setFormData((prev) => ({ ...prev, model: newValue || "" }));
                if (newValue?.value?.trim()) {
                  setErrors((prevErrors) => ({
                    ...prevErrors,
                    model: undefined,
                  }));
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Mẫu Xe"
                  error={!!errors.model}
                  helperText={errors.model}
                />
              )}
            />

            {/* truong nhap mau sac xe */}
            <Autocomplete
              sx={{
                "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                  color: "primary.main", // green color when shrink
                },
              }}
              options={colors}
              value={formData.color || ""}
              onChange={(event, newValue) => {
                setFormData((prev) => ({
                  ...prev,
                  color: newValue || "",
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
              label="Năm Sản Xuất Xe"
              name="productionYear"
              type="number"
              value={formData.productionYear || ""}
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
              label="Số ghế"
              name="seats"
              type="number"
              value={formData.seats || ""}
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
            <Autocomplete
              sx={{
                "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                  color: "primary.main", // green color when shrink
                },
              }}
              options={fuels}
              value={formData.fuel || ""}
              onChange={(event, newValue) => {
                setFormData((prev) => ({
                  ...prev,
                  fuel: newValue || "",
                }));
                if (newValue?.value?.trim()) {
                  setErrors((prevErrors) => ({
                    ...prevErrors,
                    fuel: undefined,
                  }));
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Loại nhiên liệu xe"
                  error={!!errors.fuel}
                  helperText={errors.fuel}
                />
              )}
            />

            <ToggleButtonGroup
              color="primary"
              value={formData.transmission || "Manual"}
              exclusive
              aria-label="platform"
              onChange={(event, newValue) => {
                setFormData((prev) => ({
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
              {formData.image ? (
                <div style={{ position: "relative" }}>
                  <img
                    src={URL.createObjectURL(formData.image)}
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

              {/* {formData.image && (
                <Typography sx={{ fontWeight: "bold" }}>
                  Selected file: {formData.image?.name}
                </Typography>
              )} */}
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
              width: "80%",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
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
