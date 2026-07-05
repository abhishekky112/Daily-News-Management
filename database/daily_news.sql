CREATE TABLE daily_news (
    News_Id INT AUTO_INCREMENT PRIMARY KEY,

    News_Title VARCHAR(255) NOT NULL,

    News_Description TEXT NOT NULL,

    News_Banner_Image JSON,

    News_Videos JSON,

    Category VARCHAR(100) NOT NULL,

    News_Date DATE NOT NULL,

    Region VARCHAR(100),

    Status ENUM('Active','Inactive') DEFAULT 'Active',

    Language VARCHAR(100),

    City VARCHAR(100),

    Country VARCHAR(100),

    CreatedOn TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CreatedBy VARCHAR(100),

    UpdatedOn TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    UpdatedBy VARCHAR(100)
);