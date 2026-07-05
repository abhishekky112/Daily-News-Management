<?php

require_once __DIR__ . '/../config/db.php';

class NewsModel
{
    private $conn;

    public function __construct()
    {
        global $conn;
        $this->conn = $conn;
    }

    /**
     * Get all news
     */
    public function getAllNews()
    {
        $sql = "SELECT * FROM daily_news ORDER BY CreatedOn DESC";
        $result = $this->conn->query($sql);

        if (!$result) {
            return [
                "success" => false,
                "message" => $this->conn->error
            ];
        }

        $news = [];

        while ($row = $result->fetch_assoc()) {
            $news[] = $row;
        }

        return [
            "success" => true,
            "data" => $news
        ];
    }

    /**
     * Get news by ID
     */
   /**
 * Get News By ID
 */
public function getNewsById($id)
{
    $sql = "SELECT * FROM daily_news WHERE News_Id = ?";

    $stmt = $this->conn->prepare($sql);

    if (!$stmt) {
        return [
            "success" => false,
            "message" => $this->conn->error
        ];
    }

    $stmt->bind_param("i", $id);

    $stmt->execute();

    $result = $stmt->get_result();

    if ($result->num_rows == 0) {
        return [
            "success" => false,
            "message" => "News not found."
        ];
    }

    return [
        "success" => true,
        "data" => $result->fetch_assoc()
    ];
}

    /**
     * Add news
     */
    public function addNews($data)
{
   $sql = "INSERT INTO daily_news (
    News_Title,
    News_Description,
    News_Banner_Image,
    News_Videos,
    Category,
    News_Date,
    Region,
    Status,
    Language,
    City,
    Country,
    CreatedBy
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = $this->conn->prepare($sql);

    if (!$stmt) {
        return [
            "success" => false,
            "message" => $this->conn->error
        ];
    }

  $bannerImage = json_encode($data['News_Banner_Image']);
$newsVideos = json_encode($data['News_Videos']);

$stmt->bind_param(
    "ssssssssssss",
    $data['News_Title'],
    $data['News_Description'],
    $bannerImage,
    $newsVideos,
    $data['Category'],
    $data['News_Date'],
    $data['Region'],
    $data['Status'],
    $data['Language'],
    $data['City'],
    $data['Country'],
    $data['CreatedBy']
);

$result = $stmt->execute();

if (!$result) {
    die(
        "SQL Error: " . $stmt->error .
        "<br>SQL State: " . $stmt->sqlstate
    );
}

return [
    "success" => true,
    "message" => "News added successfully."
];
}


    /**
     * Update news
     */
    /**
 * Update News
 */
public function updateNews($id, $data)
{
    $sql = "UPDATE daily_news
            SET
                News_Title = ?,
                News_Description = ?,
                Category = ?,
                News_Date = ?,
                Region = ?,
                Status = ?,
                Language = ?,
                City = ?,
                Country = ?,
                UpdatedBy = ?,
                UpdatedOn = CURRENT_TIMESTAMP
            WHERE News_Id = ?";

    $stmt = $this->conn->prepare($sql);

    if (!$stmt) {
        return [
            "success" => false,
            "message" => $this->conn->error
        ];
    }

    $stmt->bind_param(
        "ssssssssssi",
        $data['News_Title'],
        $data['News_Description'],
        $data['Category'],
        $data['News_Date'],
        $data['Region'],
        $data['Status'],
        $data['Language'],
        $data['City'],
        $data['Country'],
        $data['UpdatedBy'],
        $id
    );

    if ($stmt->execute()) {

        if ($stmt->affected_rows > 0) {
            return [
                "success" => true,
                "message" => "News updated successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "No changes were made."
        ];
    }

    return [
        "success" => false,
        "message" => $stmt->error
    ];
}

    /**
     * Delete news
     */
   /**
 * Delete News
 */
public function deleteNews($id)
{
    $sql = "DELETE FROM daily_news WHERE News_Id = ?";

    $stmt = $this->conn->prepare($sql);

    if (!$stmt) {
        return [
            "success" => false,
            "message" => $this->conn->error
        ];
    }

    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {

        if ($stmt->affected_rows > 0) {
            return [
                "success" => true,
                "message" => "News deleted successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "News not found."
        ];
    }

    return [
        "success" => false,
        "message" => $stmt->error
    ];
}
}