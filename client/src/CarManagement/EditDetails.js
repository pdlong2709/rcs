import { useState } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Container,
  Box,
  Typography,
  ListItem,
  Modal,
  List,
  ListItemText,
  CircularProgress,
  useTheme,
  Alert,
  Link,
} from "@mui/material";
import { toast } from "react-toastify";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton"; // Import từ @mui/material
import CloseIcon from "@mui/icons-material/Close";
import { useDropzone } from "react-dropzone";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import SearchIcon from "@mui/icons-material/Search";
import Swal from "sweetalert2";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const EditDetails = ({
  carData,
  setCarData,
  saveCarData,
  loading,
  setLoading,
  additionsFunctions,
  setAdditionsFunctions,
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

  const theme = useTheme(); // Lấy màu primary
  const [errors, setErrors] = useState({});
  const [searchInput, setSearchInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    try {
      const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: `${searchInput}, Việt Nam`,
            format: "json",
            addressdetails: 1,
            limit: 5,
          },
        }
      );

      const results = response.data.map((place) => ({
        fullAddress: place.display_name,
        lat: place.lat,
        lon: place.lon,
      }));

      setSearchResults(results);
    } catch (error) {
      console.error("Search failed:", error);
    }
  };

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

  const dropzoneImageFront = useDropzone({
    onDrop: handleDrop("imageFront", "imageFrontError"),
    multiple: false,
  });

  const dropzoneImageBack = useDropzone({
    onDrop: handleDrop("imageBack", "imageBackError"),
    multiple: false,
  });

  const dropzoneImageLeft = useDropzone({
    onDrop: handleDrop("imageLeft", "imageLeftError"),
    multiple: false,
  });

  const dropzoneImageRight = useDropzone({
    onDrop: handleDrop("imageRight", "imageRightError"),
    multiple: false,
  });

  const validate = () => {
    const newErrors = {};
    if (!carData?.address) newErrors.address = "Vui lòng nhập điểm đăng xe";
    if (!carData?.fuelConsumption)
      newErrors.fuelConsumption = "Vui lòng nhập lượng tiêu thụ nhiên liệu";
    if (!carData?.description) newErrors.description = "Vui lòng nhập mô tả";
    if (!carData?.imageFront)
      newErrors.imageFrontError = "Vui lòng nhập ảnh xe";
    if (!carData?.imageBack) newErrors.imageBackError = "Vui lòng nhập ảnh xe";
    if (!carData?.imageLeft) newErrors.imageLeftError = "Vui lòng nhập ảnh xe";
    if (!carData?.imageRight)
      newErrors.imageRightError = "Vui lòng nhập ảnh xe";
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

  const handleClick = (key) => {
    setAdditionsFunctions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleDeleteImage = async (fileType) => {
    setCarData((prev) => ({
      ...prev,
      [fileType]: null, // delete file from state
    }));
  };

  const handleSaveCarData = () => {
    if (!validate()) {
      setLoading(false);
      return;
    }
    saveCarData();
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
            {/* Cột trái: Địa chỉ và nhiên liệu */}
            <Box sx={{ flex: "1 1 45%" }}>
              <TextField
                label="Địa chỉ"
                value={carData?.address || ""}
                onClick={() => setOpenModal(true)}
                onChange={handleInputChange}
                fullWidth
                margin="normal"
                name="address"
                multiline
                rows={3}
                error={!!errors.address}
                helperText={errors.address}
                readOnly
                sx={{
                  "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                    color: "primary.main",
                  },
                  mb: "20px",
                }}
              />

              <Modal open={openModal} onClose={() => setOpenModal(false)}>
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: { xs: "90%", sm: 450 },
                    bgcolor: theme.palette.background.paper,
                    borderRadius: 3,
                    boxShadow: 10,
                    outline: "none",
                  }}
                >
                  {/* Header */}
                  <Box
                    sx={{
                      backgroundColor: theme.palette.primary.main, // nền xanh
                      color: theme.palette.primary.contrastText, // chữ trắng
                      px: 2,
                      py: 1,
                      borderRadius: "8px 8px 0 0",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Typography variant="h6">
                      <i
                        className="fas fa-location-dot"
                        style={{ marginRight: 8 }}
                      ></i>{" "}
                      Tìm địa chỉ
                    </Typography>
                    <IconButton
                      onClick={() => setOpenModal(false)}
                      size="small"
                      sx={{
                        color: theme.palette.primary.contrastText, // icon màu trắng
                        "&:hover": {
                          backgroundColor: theme.palette.primary.dark,
                        },
                      }}
                    >
                      <CloseIcon />
                    </IconButton>
                  </Box>

                  {/* Ô nhập tìm kiếm */}
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <TextField
                      placeholder="Nhập địa chỉ..."
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                      fullWidth
                      variant="outlined"
                      size="small"
                    />
                    <IconButton
                      onClick={handleSearch}
                      sx={{ color: theme.palette.primary.main }}
                    >
                      <SearchIcon />
                    </IconButton>
                  </Box>

                  {/* Kết quả */}
                  <List sx={{ mt: 2, maxHeight: "200px", overflowY: "auto" }}>
                    {searchResults.map((result, index) => (
                      <ListItem
                        button
                        key={index}
                        onClick={() => {
                          handleInputChange({
                            target: {
                              name: "address",
                              value: result.fullAddress,
                            },
                          });
                          setOpenModal(false);
                          setSearchInput("");
                          setSearchResults([]);
                        }}
                        sx={{
                          "&:hover": {
                            backgroundColor: theme.palette.primary.light,
                            color: theme.palette.primary.contrastText,
                          },
                          borderRadius: 2,
                          mb: 1,
                        }}
                      >
                        <ListItemText primary={result.fullAddress} />
                      </ListItem>
                    ))}
                    {searchResults.length === 0 && (
                      <Typography
                        variant="body2"
                        sx={{ mt: 2, color: "text.secondary" }}
                      >
                        Nhập từ khóa để tìm địa chỉ...
                      </Typography>
                    )}
                  </List>
                </Box>
              </Modal>

              <TextField
                fullWidth
                label="Nhiên liệu tiêu thụ trong 100km"
                name="fuelConsumption"
                value={carData?.fuelConsumption || ""}
                onChange={handleInputChange}
                error={!!errors.fuelConsumption}
                helperText={errors.fuelConsumption}
                margin="normal"
                type="number"
                sx={{
                  "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                    color: "primary.main",
                  },
                }}
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
              />
            </Box>

            {/* Cột phải: Mô tả chi tiết */}
            <Box sx={{ flex: "1 1 45%" }}>
              <TextField
                placeholder="Mô tả"
                label="Mô tả chi tiết"
                multiline
                name="description"
                onChange={handleInputChange}
                error={!!errors.description}
                helperText={errors.description}
                value={carData?.description || ""}
                rows={7}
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

          {/* Chọn các chức năng đi kèm*/}
          <Box
            sx={{
              width: "80%",
            }}
          >
            <Typography variant="h6" sx={{ mt: 4 }}>
              Chọn các chức năng đi kèm
            </Typography>
          </Box>
          <Box
            sx={{
              width: "80%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {Object.entries(additionsFunctions).map(([key, value]) => (
              <FormControlLabel
                key={key}
                control={
                  <Checkbox checked={value} onChange={() => handleClick(key)} />
                }
                label={key}
              />
            ))}
          </Box>

          {/* Chọn ảnh đằng trước và sau */}
          <Box
            sx={{
              mt: 4,
              width: "80%",
              display: "flex",
              gap: "15%",
              justifyContent: "center",
            }}
          >
            <Box>
              {carData.imageFront ? (
                <Box sx={{ position: "relative" }}>
                  <img
                    src={
                      carData?.imageFront instanceof File
                        ? URL.createObjectURL(carData.imageFront)
                        : carData?.imageFront?.url || carData?.imageFront
                    }
                    alt="Ảnh đằng trước xe"
                    style={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      borderRadius: 8,
                    }}
                  />
                  <IconButton
                    onClick={() => handleDeleteImage("imageFront")}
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
                </Box>
              ) : (
                <Box
                  {...dropzoneImageFront.getRootProps()}
                  sx={getDropzoneStyles(errors.carImageFrontError)}
                >
                  <input {...dropzoneImageFront.getInputProps()} />
                  <CloudUploadIcon sx={{ fontSize: 40, color: "#555" }} />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Nhập ảnh đằng trước xe
                  </Typography>
                  <Link
                    component="button"
                    variant="body2"
                    sx={{ color: "blue" }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Chọn file
                  </Link>
                </Box>
              )}
              {errors.imageFrontError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {errors.imageFrontError}
                </Alert>
              )}
            </Box>

            <Box>
              {carData?.imageBack ? (
                <Box sx={{ position: "relative" }}>
                  <img
                    src={
                      carData?.imageBack instanceof File
                        ? URL.createObjectURL(carData.imageBack)
                        : carData?.imageBack?.url || carData?.imageBack
                    }
                    alt="Ảnh đằng sau xe"
                    style={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      borderRadius: 8,
                    }}
                  />
                  <IconButton
                    onClick={() => handleDeleteImage("imageBack")}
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
                </Box>
              ) : (
                <Box
                  {...dropzoneImageBack.getRootProps()}
                  sx={getDropzoneStyles(errors.imageBackError)}
                >
                  <input {...dropzoneImageBack.getInputProps()} />
                  <CloudUploadIcon sx={{ fontSize: 40, color: "#555" }} />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Nhập ảnh đằng sau xe
                  </Typography>
                  <Link
                    component="button"
                    variant="body2"
                    sx={{ color: "blue" }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Chọn file
                  </Link>
                </Box>
              )}
              {errors.imageBackError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {errors.imageBackError}
                </Alert>
              )}
            </Box>
          </Box>

          {/* Chọn ảnh bên trái bên phải */}
          <Box
            sx={{
              mt: 4,
              width: "80%",
              display: "flex",
              gap: "15%",
              justifyContent: "center",
            }}
          >
            <Box>
              {carData?.imageLeft ? (
                <Box sx={{ position: "relative" }}>
                  <img
                    src={
                      carData?.imageLeft instanceof File
                        ? URL.createObjectURL(carData.imageLeft)
                        : carData?.imageLeft?.url || carData?.imageLeft
                    }
                    alt="Ảnh bên trái xe"
                    style={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      borderRadius: 8,
                    }}
                  />
                  <IconButton
                    onClick={() => handleDeleteImage("imageLeft")}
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
                </Box>
              ) : (
                <Box
                  {...dropzoneImageLeft.getRootProps()}
                  sx={getDropzoneStyles(errors.imageLeftError)}
                >
                  <input {...dropzoneImageLeft.getInputProps()} />
                  <CloudUploadIcon sx={{ fontSize: 40, color: "#555" }} />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Nhập ảnh bên trái xe
                  </Typography>
                  <Link
                    component="button"
                    variant="body2"
                    sx={{ color: "blue" }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Chọn file
                  </Link>
                </Box>
              )}
              {errors.imageLeftError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {errors.imageLeftError}
                </Alert>
              )}
            </Box>
            <Box>
              {carData?.imageRight ? (
                <Box sx={{ position: "relative" }}>
                  <img
                    src={
                      carData?.imageRight instanceof File
                        ? URL.createObjectURL(carData.imageRight)
                        : carData?.imageRight?.url || carData?.imageRight
                    }
                    alt="Ảnh bên phải xe"
                    style={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      borderRadius: 8,
                    }}
                  />
                  <IconButton
                    onClick={() => handleDeleteImage("imageRight")}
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
                </Box>
              ) : (
                <Box
                  {...dropzoneImageRight.getRootProps()}
                  sx={getDropzoneStyles(errors.imageRightError)}
                >
                  <input {...dropzoneImageRight.getInputProps()} />
                  <CloudUploadIcon sx={{ fontSize: 40, color: "#555" }} />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Nhập ảnh bên phải xe
                  </Typography>
                  <Link
                    component="button"
                    variant="body2"
                    sx={{ color: "blue" }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Chọn file
                  </Link>
                </Box>
              )}
              {errors.imageRightError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {errors.imageRightError}
                </Alert>
              )}
            </Box>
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
      </Container>
    </>
  );
};
