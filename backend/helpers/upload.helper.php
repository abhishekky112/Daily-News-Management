<?php

class UploadHelper
{
    private $maxFileSize = 5 * 1024 * 1024; // 5 MB

    private $imageExtensions = [
        'jpg',
        'jpeg',
        'png',
        'webp'
    ];

    private $videoExtensions = [
        'mp4',
        'mov',
        'avi',
        'mkv'
    ];

    /**
     * Validate Image
     */
    public function validateImage($file)
    {
        if ($file['error'] !== UPLOAD_ERR_OK) {
            return [
                "success" => false,
                "message" => "Image upload failed."
            ];
        }

        $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

        if (!in_array($extension, $this->imageExtensions)) {
            return [
                "success" => false,
                "message" => "Invalid image format."
            ];
        }

        if ($file['size'] > $this->maxFileSize) {
            return [
                "success" => false,
                "message" => "Image size should not exceed 5 MB."
            ];
        }

        return [
            "success" => true
        ];
    }


    /**
 * Upload Image
 */
public function uploadImage($file)
{
    // Validate image first
    $validation = $this->validateImage($file);

    if (!$validation['success']) {
        return $validation;
    }

    // Upload directory
    $uploadDir = __DIR__ . '/../uploads/images/';

    // Create unique file name
    $fileName = time() . "_" . uniqid() . "." .
        strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

    $destination = $uploadDir . $fileName;

    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        return [
            "success" => false,
            "message" => "Failed to upload image."
        ];
    }

    return [
        "success" => true,
        "path" => "uploads/images/" . $fileName
    ];
}

   /**
 * Validate Video
 */
public function validateVideo($file)
{
    if ($file['error'] !== UPLOAD_ERR_OK) {
        return [
            "success" => false,
            "message" => "Video upload failed."
        ];
    }

    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

    if (!in_array($extension, $this->videoExtensions)) {
        return [
            "success" => false,
            "message" => "Invalid video format."
        ];
    }

    if ($file['size'] > $this->maxFileSize) {
        return [
            "success" => false,
            "message" => "Video size should not exceed 5 MB."
        ];
    }

    return [
        "success" => true
    ];
}

/**
 * Upload Video
 */
public function uploadVideo($file)
{
    $validation = $this->validateVideo($file);

    if (!$validation['success']) {
        return $validation;
    }

    $uploadDir = __DIR__ . '/../uploads/videos/';

    $fileName = time() . "_" . uniqid() . "." .
        strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

    $destination = $uploadDir . $fileName;

    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        return [
            "success" => false,
            "message" => "Failed to upload video."
        ];
    }

    return [
        "success" => true,
        "path" => "uploads/videos/" . $fileName
    ];
}

}