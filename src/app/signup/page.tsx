"use client";
import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import Link from "next/link"; // ✅ import Link

export default function RegisterForm() {
  const provinces = [
    "กรุงเทพมหานคร", "กระบี่", "กาญจนบุรี", "กาฬสินธุ์", "กำแพงเพชร", "ขอนแก่น",
    "จันทบุรี", "ฉะเชิงเทรา", "ชลบุรี", "ชัยนาท", "ชัยภูมิ", "ชุมพร", "เชียงราย",
    "เชียงใหม่", "ตรัง", "ตราด", "ตาก", "นครนายก", "นครปฐม", "นครพนม", "นครราชสีมา",
    "นครศรีธรรมราช", "นครสวรรค์", "นนทบุรี", "นราธิวาส", "น่าน", "บึงกาฬ", "บุรีรัมย์",
    "ปทุมธานี", "ประจวบคีรีขันธ์", "ปราจีนบุรี", "ปัตตานี", "พระนครศรีอยุธยา", "พังงา",
    "พัทลุง", "พิจิตร", "พิษณุโลก", "เพชรบุรี", "เพชรบูรณ์", "แพร่", "ภูเก็ต", "มหาสารคาม",
    "มุกดาหาร", "แม่ฮ่องสอน", "ยโสธร", "ยะลา", "ร้อยเอ็ด", "ระนอง", "ระยอง", "ราชบุรี",
    "ลพบุรี", "ลำปาง", "ลำพูน", "ศรีสะเกษ", "สกลนคร", "สงขลา", "สตูล", "สมุทรปราการ",
    "สมุทรสงคราม", "สมุทรสาคร", "สระแก้ว", "สระบุรี", "สิงห์บุรี", "สุโขทัย", "สุพรรณบุรี",
    "สุราษฎร์ธานี", "สุรินทร์", "หนองคาย", "หนองบัวลำภู", "อ่างทอง", "อำนาจเจริญ",
    "อุดรธานี", "อุตรดิตถ์", "อุทัยธานี", "อุบลราชธานี"
  ];

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    birthday: "",
    address: "",
    province: "",
    gender: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.email.includes("@")) {
      alert("กรุณากรอกอีเมลที่ถูกต้อง");
      return false;
    }
    if (
      formData.password.length < 8 ||
      !/[0-9]/.test(formData.password) ||
      !/[A-Za-z]/.test(formData.password)
    ) {
      alert("รหัสผ่านต้องไม่น้อยกว่า 8 ตัว และมีทั้งตัวเลขและตัวอักษร");
      return false;
    }
    if (!formData.birthday) {
      alert("กรุณากรอกวันเดือนปีเกิด");
      return false;
    }
    if (!provinces.includes(formData.province)) {
      alert("กรุณาเลือกจังหวัดที่ถูกต้อง");
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert("ลงทะเบียนสำเร็จ!");
      console.log("ข้อมูลผู้ลงทะเบียน:", formData);
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", my: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            ฟอร์มลงทะเบียน
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="อีเมล"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <TextField
              label="รหัสผ่าน"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <TextField
              label="ชื่อ"
              name="firstName"
              fullWidth
              margin="normal"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <TextField
              label="นามสกุล"
              name="lastName"
              fullWidth
              margin="normal"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            <TextField
              label="วันเดือนปีเกิด"
              name="birthday"
              type="date"
              fullWidth
              margin="normal"
              value={formData.birthday}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              label="ที่อยู่"
              name="address"
              fullWidth
              margin="normal"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <TextField
              label="จังหวัด"
              name="province"
              select
              fullWidth
              margin="normal"
              value={formData.province}
              onChange={handleChange}
              required
            >
              {provinces.map((p, i) => (
                <MenuItem key={i} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="เพศ"
              name="gender"
              select
              fullWidth
              margin="normal"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <MenuItem value="ชาย">ชาย</MenuItem>
              <MenuItem value="หญิง">หญิง</MenuItem>
              <MenuItem value="ไม่ระบุ">ไม่ระบุ</MenuItem>
            </TextField>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              ลงทะเบียน
            </Button>

            {/* ✅ ปุ่มกลับไปหน้าแรก */}
            <Link href="/" passHref>
              <Button
                variant="outlined"
                color="secondary"
                fullWidth
                sx={{ mt: 2 }}
              >
                กลับไปหน้าแรก
              </Button>
            </Link>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
