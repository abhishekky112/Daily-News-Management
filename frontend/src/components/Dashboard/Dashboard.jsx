import { useState } from "react";
import "./Dashboard.css";

import NewsForm from "../News/NewsForm";
import NewsTable from "../News/NewsTable";
import SearchBar from "../Search/SearchBar";
import Filter from "../Filter/Filter";
import Pagination from "../Pagination/Pagination";

function Dashboard() {

    const [refresh, setRefresh] = useState(false);
    const [selectedNews, setSelectedNews] = useState(null);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("");

    const [currentPage, setCurrentPage] = useState(1);

    const recordsPerPage = 5;

    return (

<div className="dashboard-section">

    <div className="container-fluid px-4 py-3">

        <div className="card shadow-lg border-0 dashboard-card">

            <div className="card-body">

                {/* Heading */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header bg-primary text-white text-center">

                        <h2 className="fw-bold mb-0">
                            Daily News Management
                        </h2>

                    </div>

                </div>

                {/* Form */}

                <NewsForm
                    selectedNews={selectedNews}
                    refresh={refresh}
                    setRefresh={setRefresh}
                    clearSelectedNews={() => setSelectedNews(null)}
                />

                {/* Search */}

                <div className="card shadow-sm mb-4">

                    <div className="card-header bg-dark text-white text-center">

                        <h5 className="mb-0">
                            Search & Filter
                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="row g-3">

                            <div className="col-md-4">

                                <SearchBar
                                    search={search}
                                    setSearch={setSearch}
                                />

                            </div>

                            <div className="col-md-8">

                                <Filter
                                    category={category}
                                    setCategory={setCategory}
                                    status={status}
                                    setStatus={setStatus}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                {/* Table */}

                <div className="card shadow-sm">

                    <div className="card-body">

                        <NewsTable
                            refresh={refresh}
                            onEdit={setSelectedNews}
                            search={search}
                            category={category}
                            status={status}
                            currentPage={currentPage}
                            recordsPerPage={recordsPerPage}
                        />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={10}
                            setCurrentPage={setCurrentPage}
                        />

                    </div>

                </div>

                      </div>

        </div>

    </div>

</div>

);

}

export default Dashboard;