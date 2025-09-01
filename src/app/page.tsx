"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@mui/material";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>เนื้อหาหลักของเราในวันนี้</h1>

      {/* รูปโปรไฟล์ */}
      <Image
        src="/SHQ.jpg" // ใส่ไฟล์รูปในโฟลเดอร์ public เช่น public/Ai.jpg
        alt="My Profile"
        width={200}
        height={200}
        style={{ borderRadius: "50%", margin: "20px auto" }}
      />

      <p>SignIn And SignUp</p>

      {/* ปุ่มเดิม + ปุ่มใหม่ */}
      <div style={{ marginTop: "20px" }}>
        <Button variant="contained" href="/signin" style={{ marginRight: "10px" }}>
          Signin
        </Button>
        <Button variant="outlined" href="/about">
          About Me
        </Button>
      </div>
    </div>
  );
}
