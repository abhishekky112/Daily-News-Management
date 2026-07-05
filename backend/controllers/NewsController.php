<?php

require_once __DIR__ . '/../models/NewsModel.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../helpers/upload.helper.php';

class NewsController
{
    private $newsModel;

    public function __construct()
    {
        $this->newsModel = new NewsModel();
    }

    /**
     * Get all news
     */
    public function getNews()
    {
        return $this->newsModel->getAllNews();
    }

    /**
     * Get news by ID
     */
    public function getNewsById($id)
    {
        return $this->newsModel->getNewsById($id);
    }

    /**
     * Add news
     */
    /**
 * Add News
 */
public function addNews($data, $files)
{
    if (isEmpty($data['News_Title'])) {
        return ["success" => false, "message" => "News Title is required."];
    }

    if (isEmpty($data['News_Description'])) {
        return ["success" => false, "message" => "News Description is required."];
    }

    if (isEmpty($data['Category'])) {
        return ["success" => false, "message" => "Category is required."];
    }

    if (isEmpty($data['News_Date'])) {
        return ["success" => false, "message" => "News Date is required."];
    }

    $uploadHelper = new UploadHelper();

    $data['News_Banner_Image'] = [];
    $data['News_Videos'] = [];

    // Upload Banner Image
    if (
        isset($files['News_Banner_Image']) &&
        $files['News_Banner_Image']['error'] == 0
    ) {

        $image = $uploadHelper->uploadImage($files['News_Banner_Image']);

        if (!$image['success']) {
            return $image;
        }

        $data['News_Banner_Image'][] = $image['path'];
    }

    // Upload Videos
    if (
        isset($files['News_Videos']) &&
        isset($files['News_Videos']['name'])
    ) {

        $count = count($files['News_Videos']['name']);

        for ($i = 0; $i < $count; $i++) {

            if ($files['News_Videos']['error'][$i] == 0) {

                $videoFile = [
                    "name" => $files['News_Videos']['name'][$i],
                    "type" => $files['News_Videos']['type'][$i],
                    "tmp_name" => $files['News_Videos']['tmp_name'][$i],
                    "error" => $files['News_Videos']['error'][$i],
                    "size" => $files['News_Videos']['size'][$i]
                ];

                $video = $uploadHelper->uploadVideo($videoFile);

                if (!$video['success']) {
                    return $video;
                }

                $data['News_Videos'][] = $video['path'];
            }
        }
    }

    return $this->newsModel->addNews($data);
}
    /**
     * Update news
     */
   /**
 * Update News
 */
public function updateNews($id, $data, $files)
{
    if (isEmpty($data['News_Title'])) {
        return ["success" => false, "message" => "News Title is required."];
    }

    if (isEmpty($data['News_Description'])) {
        return ["success" => false, "message" => "News Description is required."];
    }

    if (isEmpty($data['Category'])) {
        return ["success" => false, "message" => "Category is required."];
    }

    if (isEmpty($data['News_Date'])) {
        return ["success" => false, "message" => "News Date is required."];
    }

    $uploadHelper = new UploadHelper();

    $data['News_Banner_Image'] = [];
    $data['News_Videos'] = [];

    // Banner Image
    if (isset($files['News_Banner_Image']) &&
        $files['News_Banner_Image']['error'] == 0) {
 
       $image = $uploadHelper->uploadImage($files['News_Banner_Image']);
        

        if (!$image['success']) {
            return $image;
        }

        $data['News_Banner_Image'][] = $image['path'];
    }

    // Multiple Videos
    if (isset($files['News_Videos'])) {

        $count = count($files['News_Videos']['name']);

        for ($i = 0; $i < $count; $i++) {

            if ($files['News_Videos']['error'][$i] == 0) {

                $videoFile = [
                    "name"=>$files['News_Videos']['name'][$i],
                    "type"=>$files['News_Videos']['type'][$i],
                    "tmp_name"=>$files['News_Videos']['tmp_name'][$i],
                    "error"=>$files['News_Videos']['error'][$i],
                    "size"=>$files['News_Videos']['size'][$i]
                ];

                $video = $uploadHelper->uploadVideo($videoFile);

                if(!$video['success']){
                    return $video;
                }

                $data['News_Videos'][] = $video['path'];
            }
        }
    }

    return $this->newsModel->updateNews($id,$data);
}

    /**
     * Delete news
     */
 /**
 * Delete News
 */
public function deleteNews($id)
{
    if (empty($id)) {
        return [
            "success" => false,
            "message" => "News ID is required."
        ];
    }

    return $this->newsModel->deleteNews($id);
}
}