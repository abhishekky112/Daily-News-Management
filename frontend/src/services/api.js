import $ from "jquery";

const BASE_URL = "http://localhost/Daily-News-Management/backend/api";

export const getNews = (success, error) => {
    $.ajax({
        url: `${BASE_URL}/getNews.php`,
        method: "GET",
        success,
        error
    });
};

export const getNewsById = (id, success, error) => {
    $.ajax({
        url: `${BASE_URL}/getNewsById.php?id=${id}`,
        method: "GET",
        success,
        error
    });
};

export const addNews = (formData, success, error) => {
    $.ajax({
        url: `${BASE_URL}/addNews.php`,
        method: "POST",
        data: formData,
        processData: false,
        contentType: false,
        dataType: "json", 
        success,
        error
    });
};

export const updateNews = (formData, success, error) => {
    $.ajax({
        url: `${BASE_URL}/updateNews.php`,
        method: "POST",
        data: formData,
        processData: false,
        contentType: false,
        success,
        error
    });
};

export const deleteNews = (id, success, error) => {
    $.ajax({
        url: `${BASE_URL}/deleteNews.php`,
        method: "POST",
        data: {
            News_Id: id
        },
        success,
        error
    });
};