import React, { useEffect, useState } from "react";
import { Table, Button, Image, Container, Card, Form, Row, Col, Spinner } from "react-bootstrap";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import NavigationBar from "../Component/NavigationBar";
import { useParams } from "react-router-dom";
import Pagination from "../Vehicle/Pagination";
import { Modal } from "react-bootstrap";

function ListUser() {
    const [users, setUsers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 8;

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [roleFilter, setRoleFilter] = useState("all");
    const [nationalFilter, setNationalFilter] = useState("all");
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null); // user đang chuẩn bị bị ban/unban
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const { id } = useParams();

    // Reset về trang 1 khi filter/search thay đổi
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter, roleFilter, nationalFilter]);

    useEffect(() => {
        axios
            .get(`http://localhost:9999/users/page`, {
                params: {
                    page: currentPage,
                    limit: limit,
                    search: searchTerm,
                    status: statusFilter,
                    role: roleFilter,
                    national: nationalFilter,
                },
            })
            .then((res) => {
                setUsers(res.data.data); // Không xóa trắng users trước đó
                setTotalPages(res.data.pagination.totalPages);
            })
            .catch((err) => console.error("Lỗi load users:", err));
    }, [currentPage, searchTerm, statusFilter, roleFilter, nationalFilter]);

    const toggleUserStatus = async (userId) => {
        try {
            await axios.post(`http://localhost:9999/users/updateStatus/${userId}`);
            // Sau khi update thành công, gọi lại API để load lại danh sách user
            axios
                .get(`http://localhost:9999/users/page`, {
                    params: {
                        page: currentPage,
                        limit: limit,
                        search: searchTerm,
                        status: statusFilter,
                        role: roleFilter,
                        national: nationalFilter,
                    },
                })
                .then((res) => {
                    setUsers(res.data.data);
                    setTotalPages(res.data.pagination.totalPages);
                });
            showSuccessToast('Cập nhận trạng thái thành công!')
        } catch (err) {
            console.error("Lỗi khi update trạng thái user:", err);
            alert("Không thể cập nhật trạng thái người dùng.");
        }
    };
    const handleOpenModal = (user) => {
        setSelectedUser(user);
        setShowModal(true);
    };
    const handleConfirmToggle = async () => {
        if (selectedUser) {
            await toggleUserStatus(selectedUser._id);
            setShowModal(false);
            setSelectedUser(null);
        }
    };

    const showSuccessToast = (message) => {
        setToastMessage(message);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000); // 3 giây tự tắt
    };
    return (
        <>
            <AdminSidebar />
            <div className="flex-grow-1 d-flex flex-column" style={{ paddingLeft: "240px" }}>
                <NavigationBar primaryButtonLink="#footer" id={id} />

                <Container className="mt-4">
                    <Card className="shadow-lg rounded-4 border-0 mt-5">
                        <Card.Header className="bg-primary text-white rounded-top-4 py-3 px-4 d-flex align-items-center">
                            <i className="fas fa-users me-2 fs-4"></i>
                            <h4 className="mb-0">Quản lý người dùng</h4>
                        </Card.Header>

                        {/* Search + Filter */}
                        <Form className="mt-3 px-4">
                            <Row className="g-3 align-items-center">
                                <Col md={3}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Tìm kiếm theo tên hoặc email..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </Col>
                                <Col md={3}>
                                    <Form.Select
                                        value={nationalFilter}
                                        onChange={(e) => setNationalFilter(e.target.value)}
                                    >
                                        <option value="all">Tất cả quốc tịch</option>
                                        {Array.from(new Set(users.map((u) => u.national))).map((n) => (
                                            <option key={n} value={n}>{n}</option>
                                        ))}
                                    </Form.Select>
                                </Col>
                                <Col md={3}>
                                    <Form.Select
                                        value={roleFilter}
                                        onChange={(e) => setRoleFilter(e.target.value)}
                                    >
                                        <option value="all">Tất cả vai trò</option>
                                        <option value="admin">Admin</option>
                                        <option value="customer">Customer</option>
                                        <option value="owner">Owner</option>
                                    </Form.Select>
                                </Col>
                                <Col md={3}>
                                    <Form.Select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                    >
                                        <option value="all">Tất cả trạng thái</option>
                                        <option value="active">Hoạt động</option>
                                        <option value="inactive">Bị khóa</option>
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Form>

                        <Card.Body className="px-4 py-4">

                            <>
                                <Table striped bordered hover responsive className="mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Avatar</th>
                                            <th>Họ tên</th>
                                            <th>Email</th>
                                            <th>SĐT</th>
                                            <th>Quốc tịch</th>
                                            <th>Ví (VND)</th>
                                            <th>Username</th>
                                            <th>Vai trò</th>
                                            <th>Trạng thái</th>
                                            <th>Hành động</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.length === 0 ? (
                                            <tr>
                                                <td colSpan="10" className="text-center text-muted py-4">
                                                    <i className="fas fa-user-slash me-2"></i>Không có người dùng nào được tìm thấy.
                                                </td>
                                            </tr>
                                        ) : (
                                            users.map((user) => (
                                                <tr key={user._id?.$oid || user._id}>
                                                    <td>
                                                        <Image src={user.avatar} roundedCircle width="50" height="50" />
                                                    </td>
                                                    <td>{user.name}</td>
                                                    <td>{user.email}</td>
                                                    <td>{user.phoneNumber}</td>
                                                    <td>{user.national}</td>
                                                    <td>{user.wallet.toLocaleString()}</td>
                                                    <td>{user.username}</td>
                                                    <td>{user.role}</td>
                                                    <td>
                                                        <span
                                                            className={`badge ${user.status === "active" ? "bg-success" : "bg-secondary"}`}
                                                        >
                                                            {user.status}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <Button
                                                            variant={user.status === "active" ? "danger" : "primary"}
                                                            size="sm"
                                                            style={{ width: "80px" }}
                                                            onClick={() => handleOpenModal(user)}
                                                        >
                                                            {user.status === "active" ? "Ban" : "Unban"}
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>

                                </Table>

                                {/* Pagination */}
                                <div className="d-flex justify-content-center mt-4 w-100">
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={(page) => setCurrentPage(page)}
                                    />
                                </div>
                                <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                                    <Modal.Header closeButton>
                                        <Modal.Title>Xác nhận</Modal.Title>
                                    </Modal.Header>
                                    <Modal.Body>
                                        {selectedUser && (
                                            <p>
                                                Bạn có chắc chắn muốn{" "}
                                                <strong>{selectedUser.status === "active" ? "ban (khóa)" : "unban (mở khóa)"}</strong>{" "}
                                                người dùng <strong>{selectedUser.name}</strong> không?
                                            </p>
                                        )}
                                    </Modal.Body>
                                    <Modal.Footer>
                                        <Button variant="secondary" onClick={() => setShowModal(false)}>
                                            Hủy
                                        </Button>
                                        <Button
                                            variant={selectedUser?.status === "active" ? "danger" : "success"}
                                            onClick={handleConfirmToggle}
                                        >
                                            {selectedUser?.status === "active" ? "Ban" : "Unban"}
                                        </Button>
                                    </Modal.Footer>
                                </Modal>
                                {showToast && (
                                    <div
                                        className="position-fixed end-0 p-3"
                                        style={{ top: "45px", zIndex: 9999 }} // 👈 Chỉnh khoảng cách top xuống
                                    >
                                        <div className="toast show align-items-center text-bg-success border-0">
                                            <div className="d-flex">
                                                <div className="toast-body">
                                                    {toastMessage}
                                                </div>
                                                <button
                                                    type="button"
                                                    className="btn-close btn-close-white me-2 m-auto"
                                                    aria-label="Close"
                                                    onClick={() => setShowToast(false)}
                                                ></button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        </Card.Body>
                    </Card>
                </Container>
            </div>
        </>
    );
}

export default ListUser;
