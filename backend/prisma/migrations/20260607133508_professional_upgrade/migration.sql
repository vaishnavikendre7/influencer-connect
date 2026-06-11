-- AlterTable
ALTER TABLE `application` ADD COLUMN `availabilityDate` DATETIME(3) NULL,
    ADD COLUMN `avgViews` INTEGER NULL,
    ADD COLUMN `consentGiven` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `email` VARCHAR(191) NULL,
    ADD COLUMN `engagementRate` DOUBLE NULL,
    ADD COLUMN `expectedCompensation` DOUBLE NULL,
    ADD COLUMN `followersCount` INTEGER NULL,
    ADD COLUMN `fullName` VARCHAR(191) NULL,
    ADD COLUMN `instagramHandle` VARCHAR(191) NULL,
    ADD COLUMN `phone` VARCHAR(191) NULL,
    ADD COLUMN `portfolio` TEXT NULL,
    ADD COLUMN `previousCollabs` TEXT NULL,
    ADD COLUMN `sampleWork` VARCHAR(191) NULL,
    ADD COLUMN `whySuitable` TEXT NULL,
    ADD COLUMN `youtubeHandle` VARCHAR(191) NULL,
    MODIFY `status` VARCHAR(191) NOT NULL DEFAULT 'APPLIED',
    MODIFY `message` TEXT NOT NULL;

-- AlterTable
ALTER TABLE `campaign` ADD COLUMN `applicationDeadline` DATETIME(3) NULL,
    ADD COLUMN `deliverables` TEXT NULL,
    ADD COLUMN `endDate` DATETIME(3) NULL,
    ADD COLUMN `guidelines` TEXT NULL,
    ADD COLUMN `influencerRequirements` TEXT NULL,
    ADD COLUMN `maxFollowers` INTEGER NULL,
    ADD COLUMN `minEngagement` DOUBLE NULL,
    ADD COLUMN `minFollowers` INTEGER NULL,
    ADD COLUMN `objective` TEXT NULL,
    ADD COLUMN `paymentType` VARCHAR(191) NULL,
    ADD COLUMN `postsRequired` INTEGER NULL,
    ADD COLUMN `productDetails` TEXT NULL,
    ADD COLUMN `reelsRequired` INTEGER NULL,
    ADD COLUMN `startDate` DATETIME(3) NULL,
    ADD COLUMN `storiesRequired` INTEGER NULL,
    ADD COLUMN `targetAudience` VARCHAR(191) NULL,
    ADD COLUMN `termsAndConditions` TEXT NULL,
    MODIFY `description` TEXT NOT NULL;

-- CreateTable
CREATE TABLE `InfluencerProfile` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `bio` TEXT NULL,
    `profilePhoto` VARCHAR(191) NULL,
    `coverImage` VARCHAR(191) NULL,
    `category` VARCHAR(191) NULL,
    `instagramHandle` VARCHAR(191) NULL,
    `youtubeHandle` VARCHAR(191) NULL,
    `twitterHandle` VARCHAR(191) NULL,
    `facebookHandle` VARCHAR(191) NULL,
    `tiktokHandle` VARCHAR(191) NULL,
    `followersCount` INTEGER NULL,
    `avgReelViews` INTEGER NULL,
    `avgStoryViews` INTEGER NULL,
    `engagementRate` DOUBLE NULL,
    `previousBrands` TEXT NULL,
    `achievements` TEXT NULL,
    `portfolio` TEXT NULL,
    `location` VARCHAR(191) NULL,
    `languages` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `InfluencerProfile_userId_key`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Contract` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `campaignId` INTEGER NOT NULL,
    `businessId` INTEGER NOT NULL,
    `influencerId` INTEGER NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `deliverables` TEXT NOT NULL,
    `paymentAmount` DOUBLE NOT NULL,
    `paymentTerms` TEXT NOT NULL,
    `startDate` DATETIME(3) NOT NULL,
    `endDate` DATETIME(3) NOT NULL,
    `confidentiality` TEXT NOT NULL,
    `contentOwnership` TEXT NOT NULL,
    `cancellationPolicy` TEXT NOT NULL,
    `legalTerms` TEXT NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'SENT',
    `influencerSigned` BOOLEAN NOT NULL DEFAULT false,
    `businessSigned` BOOLEAN NOT NULL DEFAULT false,
    `signedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `InfluencerProfile` ADD CONSTRAINT `InfluencerProfile_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Contract` ADD CONSTRAINT `Contract_campaignId_fkey` FOREIGN KEY (`campaignId`) REFERENCES `Campaign`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Contract` ADD CONSTRAINT `Contract_businessId_fkey` FOREIGN KEY (`businessId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Contract` ADD CONSTRAINT `Contract_influencerId_fkey` FOREIGN KEY (`influencerId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
