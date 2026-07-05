import { useEffect, useMemo, useState } from "react";
import { getNews, deleteNews } from "../../services/api";
import { toast } from "react-toastify";

function NewsTable({
    refresh,
    onEdit,
    search,
    category,
    status,
    currentPage,
    recordsPerPage
}) {

    const [newsList, setNewsList] = useState([]);
    const [selectedRows, setSelectedRows] = useState([]);

    const loadNews = () => {

        getNews(

            (response) => {

                if (response.success) {

                    setNewsList(response.data);

                    setSelectedRows([]);

                } else {

                    toast.error(response.message);

                }

            },

            () => {

                toast.error("Unable to load news.");

            }

        );

    };

    useEffect(() => {

        loadNews();

    }, [refresh]);

    const handleDelete = (id) => {

        if (!window.confirm("Delete this news?")) return;

        deleteNews(

            id,

            (response) => {

                if (response.success) {

                    toast.success(response.message);

                    loadNews();

                } else {

                    toast.error(response.message);

                }

            },

            () => {

                toast.error("Delete failed.");

            }

        );

    };

    const filteredNews = useMemo(() => {

        return newsList.filter((item) => {

            const titleMatch = item.News_Title
                .toLowerCase()
                .includes(search.toLowerCase());

            const categoryMatch =
                category === "" ||
                item.Category === category;

            const statusMatch =
                status === "" ||
                item.Status === status;

            return titleMatch && categoryMatch && statusMatch;

        });

    }, [newsList, search, category, status]);

    const totalPages = Math.ceil(filteredNews.length / recordsPerPage);

    const startIndex = (currentPage - 1) * recordsPerPage;

    const currentNews = filteredNews.slice(
        startIndex,
        startIndex + recordsPerPage
    );

    // Select All

    const handleSelectAll = (e) => {

        if (e.target.checked) {

            setSelectedRows(currentNews.map(item => item.News_Id));

        } else {

            setSelectedRows([]);

        }

    };

    // Select One

    const handleSelect = (id) => {

        if (selectedRows.includes(id)) {

            setSelectedRows(
                selectedRows.filter(item => item !== id)
            );

        } else {

            setSelectedRows([...selectedRows, id]);

        }

    };

    // Delete Selected

    const deleteSelected = () => {

        if (selectedRows.length === 0) {

            toast.warning("Please select at least one record.");

            return;

        }

        if (!window.confirm("Delete selected news?")) {

            return;

        }

        let deleted = 0;

        selectedRows.forEach(id => {

            deleteNews(

                id,

                () => {

                    deleted++;

                    if (deleted === selectedRows.length) {

                        toast.success("Selected news deleted.");

                        loadNews();

                    }

                },

                () => {

                    toast.error("Delete failed.");

                }

            );

        });

    };

    return (

        <div className="card shadow mt-4">

            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">

    <h4 className="mb-0 fw-bold">
        News List
    </h4>

    <div className="d-flex align-items-center">


        <button
            className="btn btn-danger btn-sm"
            disabled={selectedRows.length === 0}
            onClick={deleteSelected}
        >
            Delete Selected
        </button>

    </div>

</div>

            <div className="card-body table-responsive">

                <table className="table table-bordered table-striped table-hover align-middle">

                    <thead className="table-primary">

                        <tr>

                           <th style={{ minWidth: "130px" }}>

    <div className="d-flex align-items-center">

        <input
            type="checkbox"
            className="form-check-input me-2"
            checked={
                currentNews.length > 0 &&
                selectedRows.length === currentNews.length
            }
            onChange={handleSelectAll}
        />

        <span className="fw-semibold">
            Select All
        </span>

    </div>

</th>

                            <th>ID</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>City</th>
                            <th>Country</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            currentNews.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="text-center"
                                    >

                                        No News Found

                                    </td>

                                </tr>

                                :

                                currentNews.map(item => (

                                    <tr key={item.News_Id}>

                                        <td>

                                            <input
                                                type="checkbox"
                                                checked={selectedRows.includes(item.News_Id)}
                                                onChange={() => handleSelect(item.News_Id)}
                                            />

                                        </td>

                                        <td>{item.News_Id}</td>

                                        <td>{item.News_Title}</td>

                                        <td>{item.Category}</td>

                                        <td>{item.News_Date}</td>

                                        <td>

                                            <span
                                                className={
                                                    item.Status === "Active"
                                                        ? "badge bg-success"
                                                        : "badge bg-danger"
                                                }
                                            >

                                                {item.Status}

                                            </span>

                                        </td>

                                        <td>{item.City}</td>

                                        <td>{item.Country}</td>

                                        <td>

                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() => onEdit(item)}
                                            >

                                                Edit

                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDelete(item.News_Id)}
                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

                <div className="d-flex justify-content-between align-items-center mt-3">

                    <span>

                        Total Records : {filteredNews.length}

                    </span>

                    <span>

                        Page {currentPage} of {totalPages || 1}

                    </span>

                </div>

            </div>

        </div>

    );

}

export default NewsTable;