-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hs_goods` (
    `hsCode` CHAR(10) NOT NULL,
    `goodsName` VARCHAR(255) NOT NULL,
    `declareElements` TEXT NULL,
    `unitLegal1` VARCHAR(20) NULL,
    `unitLegal2` VARCHAR(20) NULL,
    `rateMfnImport` DECIMAL(6, 3) NULL,
    `rateGeneralImport` DECIMAL(6, 3) NULL,
    `rateProvisional` DECIMAL(6, 3) NULL,
    `rateExcise` DECIMAL(6, 3) NULL,
    `rateExportDuty` DECIMAL(6, 3) NULL,
    `rateExportRebate` DECIMAL(6, 3) NULL,
    `rateVat` DECIMAL(6, 3) NULL,
    `customsSupervision` VARCHAR(20) NULL,
    `ciqCategory` VARCHAR(20) NULL,

    INDEX `hs_goods_goodsName_idx`(`goodsName`),
    INDEX `hs_goods_customsSupervision_idx`(`customsSupervision`),
    INDEX `hs_goods_ciqCategory_idx`(`ciqCategory`),
    PRIMARY KEY (`hsCode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
