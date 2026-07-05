import { useState, useEffect } from "react";
import { addNews, updateNews } from "../../services/api";
import { toast } from "react-toastify";

function NewsForm({
    selectedNews,
    refresh,
    setRefresh,
    clearSelectedNews
}) {

    const [formData, setFormData] = useState({
        News_Id: "",
        News_Title: "",
        News_Description: "",
        Category: "",
        News_Date: "",
        Region: "",
        Status: "Active",
        Language: "",
        City: "",
        Country: "",
        CreatedBy: "Admin",
        UpdatedBy: "Admin"
    });

    const [bannerImage, setBannerImage] = useState(null);
    const [videos, setVideos] = useState([]);

    useEffect(() => {

        if (!selectedNews) return;

        setFormData({

            News_Id: selectedNews.News_Id,

            News_Title: selectedNews.News_Title,

            News_Description: selectedNews.News_Description,

            Category: selectedNews.Category,

            News_Date: selectedNews.News_Date,

            Region: selectedNews.Region,

            Status: selectedNews.Status,

            Language: selectedNews.Language,

            City: selectedNews.City,

            Country: selectedNews.Country,

            CreatedBy: selectedNews.CreatedBy,

            UpdatedBy: "Admin"

        });

    }, [selectedNews]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleBanner = (e) => {

        setBannerImage(e.target.files[0]);

    };

    const handleVideos = (e) => {

        setVideos(e.target.files);

    };

    const resetForm = () => {

        setFormData({
            News_Id: "",
            News_Title: "",
            News_Description: "",
            Category: "",
            News_Date: "",
            Region: "",
            Status: "Active",
            Language: "",
            City: "",
            Country: "",
            CreatedBy: "Admin",
            UpdatedBy: "Admin"
        });

        setBannerImage(null);
        setVideos([]);

        clearSelectedNews();   // ⭐ Important
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!formData.News_Title.trim()) {
            toast.error("News Title is required");
            return;
        }

        if (!formData.News_Description.trim()) {
            toast.error("News Description is required");
            return;
        }

        if (!formData.Category.trim()) {
            toast.error("Category is required");
            return;
        }

        if (!formData.News_Date) {
            toast.error("News Date is required");
            return;
        }

        console.log("Form Data :", formData);
        console.log("News Date :", formData.News_Date);

        const data = new FormData();

        Object.keys(formData).forEach(key => {

            data.append(key, formData[key]);

        });

        if (bannerImage) {

            data.append("News_Banner_Image", bannerImage);

        }

        for (let i = 0; i < videos.length; i++) {

            data.append("News_Videos[]", videos[i]);

        }

        if (formData.News_Id === "") {

            addNews(
                data,

                (response) => {
                    if (response.success) {

                        toast.success(response.message);

                        localStorage.setItem(
                            "NewsDetails",
                            JSON.stringify(formData)
                        );

                        resetForm();

                        clearSelectedNews();

                        setRefresh(!refresh);

                    }
                    else {

                        toast.error(response.message);

                    }

                },

               (xhr) => {

    console.log("Status:", xhr.status);
    console.log("Response:", xhr.responseText);

    toast.error(xhr.responseText || "Server Error");

}

            );

        } else {
            data.append("News_Id", formData.News_Id);

            updateNews(
                data,

                (response) => {

                    if (response.success) {

                        toast.success(response.message);

                        localStorage.setItem(
                            "NewsDetails",
                            JSON.stringify(formData)
                        );

                        resetForm();

                        clearSelectedNews();

                        setRefresh(!refresh);

                    } else {

                        toast.error(response.message);

                    }

                },

                () => {

                    toast.error("Server Error");

                }

            );

        }

    };

    return (

      <div className="card shadow-lg border-0 mb-4">

          <div className="card-header bg-primary text-white text-center py-3">

                <h4 className="fw-bold mb-0">

                    {formData.News_Id === ""
                        ? "Add News"
                        : "Update News"}

                </h4>

            </div>

           <div className="card-body p-4">

                <form onSubmit={handleSubmit}>

                  <div className="row g-3">

                       <div className="col-md-6">

                           <label className="form-label fw-semibold">

                                News Title

                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="News_Title"
                                value={formData.News_Title}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                           <label className="form-label fw-semibold">

                                Category

                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="Category"
                                value={formData.Category}
                                onChange={handleChange}
                            />

                        </div>

                       <div className="col-12">

                          <label className="form-label fw-semibold">

                                Description

                            </label>

                            <textarea
                                className="form-control"
                                rows="4"
                                name="News_Description"
                                value={formData.News_Description}
                                onChange={handleChange}
                            />

                        </div>
<div className="col-md-4 mb-3">

    <label className="form-label fw-semibold">
        Date
    </label>

    <input
        type="date"
        className="form-control"
        name="News_Date"
        value={formData.News_Date}
        onChange={handleChange}
    />

</div>

                        <div className="col-md-4 mb-3">

                            <label>Status</label>

                            <select
                                className="form-select"
                                name="Status"
                                value={formData.Status}
                                onChange={handleChange}
                            >

                                <option value="Active">

                                    Active

                                </option>

                                <option value="Inactive">

                                    Inactive

                                </option>

                            </select>

                        </div>

                        <div className="col-md-4 mb-3">

                            <label>Region</label>

                            <input
                                type="text"
                                className="form-control"
                                name="Region"
                                value={formData.Region}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <label>Language</label>

                            <input
                                type="text"
                                className="form-control"
                                name="Language"
                                value={formData.Language}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <label>City</label>

                            <input
                                type="text"
                                className="form-control"
                                name="City"
                                value={formData.City}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <label>Country</label>

                            <input
                                type="text"
                                className="form-control"
                                name="Country"
                                value={formData.Country}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>

                                Banner Image

                            </label>

                            <input
                                type="file"
                                className="form-control"
                                accept="image/*"
                                onChange={handleBanner}
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>

                                Videos

                            </label>

                            <input
                                type="file"
                                className="form-control"
                                multiple
                                accept="video/*"
                                onChange={handleVideos}
                            />

                        </div>

                    </div>

                    <button
                        className="btn btn-success me-2"
                        type="submit"
                    >

                        {formData.News_Id === ""
                            ? "Save News"
                            : "Update News"}

                    </button>

                   <button
type="button"
className="btn btn-secondary px-4 py-2"
                        onClick={resetForm}
                    >

                        Reset

                    </button>

                </form>

            </div>

        </div>

    );

}

export default NewsForm;