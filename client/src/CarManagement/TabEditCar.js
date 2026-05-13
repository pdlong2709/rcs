import { useState, useEffect } from "react";
import axios from "axios";
import { Tabs, Tab, Box, Container, Paper } from "@mui/material";
import { EditCarDetail } from "./EditCar";
import { toast } from "react-toastify";
import InfoIcon from "@mui/icons-material/Info";
import ListAltIcon from "@mui/icons-material/ListAlt";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import { EditPricing } from "./EditPricing";
import { EditBasic } from "./EditBasic";
import { EditDetails } from "./EditDetails";
import { Skeleton, Stack } from "@mui/material";

export const TabEditCar = () => {
  const [carData, setCarData] = useState(null);
  const [images, setImages] = useState([]);
  const [selectedTab, setSelectedTab] = useState(0);
  const [loaded, setloaded] = useState(true);
  const [loading, setLoading] = useState(false);
  const [additionsFunctions, setAdditionsFunctions] = useState({
    bluetooth: false,
    gps: false,
    camera: false,
    sunRoof: false,
    childLock: false,
    childSeat: false,
    dvd: false,
    usb: false,
  });
  const convertToObject = (array) => {
    const allOptions = {
      bluetooth: false,
      gps: false,
      camera: false,
      sunRoof: false,
      childLock: false,
      childSeat: false,
      dvd: false,
      usb: false,
    };

    array.forEach((key) => {
      if (key in allOptions) {
        allOptions[key] = true;
      }
    });

    return allOptions;
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const saveCarData = async () => {
    try {
      const selectedAdditions = Object.keys(additionsFunctions).filter(
        (key) => additionsFunctions[key]
      );

      // Chuẩn bị dữ liệu
      const formData = new FormData();
      formData.append("termOfUse", carData?.termOfUse);
      formData.append("basePrice", carData?.basePrice);
      formData.append("deposit", carData?.deposit);
      formData.append("color", carData?.color);
      if (carData?.image instanceof File) {
        formData.append("image", carData.image);
      }
      if (carData?.imageFront instanceof File) {
        formData.append("imageFront", carData.imageFront);
      }
      if (carData?.imageBack instanceof File) {
        formData.append("imageBack", carData.imageBack);
      }
      if (carData?.imageLeft instanceof File) {
        formData.append("imageLeft", carData.imageLeft);
      }
      if (carData?.imageRight instanceof File) {
        formData.append("imageRight", carData.imageRight);
      }
      formData.append("address", carData?.address);
      formData.append("description", carData?.description);
      formData.append("fuelConsumption", carData?.fuelConsumption);
      formData.append("additionsFunctions", JSON.stringify(selectedAdditions));

      // Gọi API edit
      await axios.put(
        `http://localhost:9999/cars/68776b7ef0264c975badcdd4`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success("Cập nhật xe thành công!");
      //  Gọi tiếp bước tiếp theo (ví dụ setStep hoặc navigate)
    } catch (error) {
      console.error("Lỗi cập nhật xe:", error);
      toast.error("Cập nhật xe thất bại!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:9999/cars/68776b7ef0264c975badcdd4")
      .then((response) => {
        if (response.data && response.data.data) {
          setCarData(response.data.data);
          setImages(
            [
              response.data.data.imageFront?.url,
              response.data.data.imageBack?.url,
              response.data.data.imageLeft?.url,
              response.data.data.imageRight?.url,
            ].filter(Boolean)
          );
          setAdditionsFunctions(
            convertToObject(response.data.data.additionsFunctions)
          );
          console.log(response.data.data);
        } else {
          toast.error("Không thể tải thông tin xe");
        }
      })
      .catch((error) => {
        console.error("Lỗi khi tải thông tin xe:", error);
        toast.error("Lỗi khi tải thông tin xe");
      })
      .finally(() => {
        setloaded(false);
      });
  }, []);

  useEffect(() => {
    if (!carData) return;

    const getImageSrc = (image) => {
      if (!image) return null;
      if (image instanceof File) {
        return URL.createObjectURL(image); // người dùng vừa upload
      } else if (typeof image === "object" && image.url) {
        return image.url; // object từ backend
      }
      return null;
    };

    setImages(
      [
        getImageSrc(carData.imageFront),
        getImageSrc(carData.imageBack),
        getImageSrc(carData.imageLeft),
        getImageSrc(carData.imageRight),
      ].filter(Boolean)
    );
  }, [carData]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ width: "100%" }}>
        {/* <Box sx={{ borderBottom: 1, borderColor: "divider" }}> */}
        <EditCarDetail carData={carData} images={images} />
        {/* </Box> */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            variant="fullWidth"
          >
            <Tab
              icon={<InfoIcon />}
              label="Basic Information"
              iconPosition="start"
            />
            <Tab icon={<ListAltIcon />} label="Details" iconPosition="start" />
            <Tab
              icon={<AttachMoneyIcon />}
              label="Pricing"
              iconPosition="start"
            />
          </Tabs>
        </Box>
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            borderRadius: 4,
            backgroundColor: "#fdfdfd",
          }}
        >
          {loaded ? (
            <Stack spacing={2}>
              <Skeleton variant="rectangular" height={50} />
              <Skeleton variant="rectangular" height={200} />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="80%" />
            </Stack>
          ) : (
            <>
              {selectedTab === 0 && (
                <EditBasic
                  carData={carData}
                  setCarData={setCarData}
                  saveCarData={saveCarData}
                  loading={loading}
                  setLoading={setLoading}
                />
              )}
              {selectedTab === 1 && (
                <EditDetails
                  carData={carData}
                  setCarData={setCarData}
                  saveCarData={saveCarData}
                  loading={loading}
                  setLoading={setLoading}
                  additionsFunctions={additionsFunctions}
                  setAdditionsFunctions={setAdditionsFunctions}
                />
              )}
              {selectedTab === 2 && (
                <EditPricing
                  carData={carData}
                  setCarData={setCarData}
                  saveCarData={saveCarData}
                  loading={loading}
                  setLoading={setLoading}
                />
              )}
            </>
          )}
        </Paper>
      </Box>
    </Container>
  );
};
