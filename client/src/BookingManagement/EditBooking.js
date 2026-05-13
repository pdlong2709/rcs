import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Container, Form, Button, Spinner, Alert } from "react-bootstrap";

function EditBooking() {
    const { bookingId } = useParams();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("");

    useEffect(() => {
        axios.get(`http://localhost:9999/bookings/detail/${bookingId}`)
            .then(res => {
                setBooking(res.data.data);
                setStatus(res.data.data.status);
                setLoading(false);
            })
            .catch(err => {
                console.error("Lỗi lấy dữ liệu:", err);
                setLoading(false);
            });
    }, [bookingId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:9999/bookings/${bookingId}`, {
                status: status
            });
            alert("Cập nhật thành công");
        } catch (err) {
            alert("Cập nhật thất bại");
            console.error(err);
        }
    };

    if (loading) return <div className="d-flex justify-content-center mt-5"><Spinner animation="border" /></div>;

    return (
        <Container className="mt-5">
            <h3>Chỉnh sửa Booking</h3>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Trạng thái</Form.Label>
                    <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="pending">pending</option>
                        <option value="confirmed">confirmed</option>
                        <option value="cancelled">cancelled</option>
                    </Form.Select>
                </Form.Group>
                <Button type="submit" variant="primary">Lưu thay đổi</Button>
            </Form>
        </Container>
    );
}

export default EditBooking;
