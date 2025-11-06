-- MySQL dump 10.13  Distrib 8.0.22-13, for Linux (x86_64)
--
-- Host: localhost    Database: bnosp2orfoyzd7yhdeff
-- ------------------------------------------------------
-- Server version	8.0.22-13

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
/*!50717 SELECT COUNT(*) INTO @rocksdb_has_p_s_session_variables FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = 'performance_schema' AND TABLE_NAME = 'session_variables' */;
/*!50717 SET @rocksdb_get_is_supported = IF (@rocksdb_has_p_s_session_variables, 'SELECT COUNT(*) INTO @rocksdb_is_supported FROM performance_schema.session_variables WHERE VARIABLE_NAME=\'rocksdb_bulk_load\'', 'SELECT 0') */;
/*!50717 PREPARE s FROM @rocksdb_get_is_supported */;
/*!50717 EXECUTE s */;
/*!50717 DEALLOCATE PREPARE s */;
/*!50717 SET @rocksdb_enable_bulk_load = IF (@rocksdb_is_supported, 'SET SESSION rocksdb_bulk_load = 1', 'SET @rocksdb_dummy_bulk_load = 0') */;
/*!50717 PREPARE s FROM @rocksdb_enable_bulk_load */;
/*!50717 EXECUTE s */;
/*!50717 DEALLOCATE PREPARE s */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int NOT NULL AUTO_INCREMENT,
  `brand_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `mobile_number` varchar(255) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `twiter_link` varchar(255) DEFAULT NULL,
  `linkedin_link` varchar(255) DEFAULT NULL,
  `fb_link` varchar(255) DEFAULT NULL,
  `insta_link` varchar(255) DEFAULT NULL,
  `youtube_link` varchar(255) DEFAULT NULL,
  `expirence_in_year` int DEFAULT NULL,
  `complet_project_numbers` int DEFAULT NULL,
  `happy_clint_numbers` int DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `ix_admins_id` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'DryMate Mushrooms ','DryMate@example.com','+919636642396','','https://x.com/account/access','https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app','https://facebook.com/yourusername','https://www.instagram.com/drymatemushroom?igsh=YzVsbGh3cjJqaTh3','https://www.youtube.com/',5,20,50,'2025-05-16 01:08:17','2025-06-29 16:17:36');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `classes`
--

DROP TABLE IF EXISTS `classes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `classes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `trainer_id` int NOT NULL,
  `day` varchar(255) NOT NULL,
  `class_name` varchar(255) NOT NULL,
  `timeing` varchar(255) NOT NULL,
  `created_at` datetime DEFAULT (now()),
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `trainer_id` (`trainer_id`),
  KEY `ix_classes_id` (`id`),
  CONSTRAINT `classes_ibfk_1` FOREIGN KEY (`trainer_id`) REFERENCES `trainers` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `classes`
--

LOCK TABLES `classes` WRITE;
/*!40000 ALTER TABLE `classes` DISABLE KEYS */;
/*!40000 ALTER TABLE `classes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contacts`
--

DROP TABLE IF EXISTS `contacts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contacts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `subject` varchar(150) NOT NULL,
  `message` text NOT NULL,
  PRIMARY KEY (`id`),
  KEY `ix_contacts_id` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contacts`
--

LOCK TABLES `contacts` WRITE;
/*!40000 ALTER TABLE `contacts` DISABLE KEYS */;
INSERT INTO `contacts` VALUES (1,'deepak kumawat','deepakkumawat1752@gmail.com','test','gffgff'),(2,'deepak kumawat','deepakkumawat1752@gmail.com','sasasas','ssssssssssssssssssssss'),(3,'Deepak','deepakkumawat1752@gmail.com','Tttt','Hiii'),(4,'Premprakash kumawat','kumawatpremprakash4@gmail.com','Checking website ','Checking website '),(5,'Bhupendra Kashyap ','bhupendrakashyap53@gmail.com','Mushroom Farm ','Mushroom Farm '),(6,'Bhargish Vaghasia','bhargishvaghasia2026@gmail.com','Training ','Join training ');
/*!40000 ALTER TABLE `contacts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `price` float NOT NULL,
  `discount` float DEFAULT NULL,
  `final_price` float NOT NULL,
  `discripction` varchar(255) NOT NULL,
  `status` varchar(50) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `ix_products_id` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (12,'Fresh Button Mushroom 200g',129,50,79,'100% pure botton mushroom|Fresh & Organic| ','active','uploads/products/booton_mushroom.jpg','2025-06-12 15:20:37','2025-07-14 11:59:54'),(17,'Fresh Oyster Mushroom 200g',129,50,79,'100% pure oyster mushroom | Fresh & Organic|','active','uploads/products/white_oyster.jpg','2025-06-29 08:19:05','2025-07-14 12:22:25'),(18,'Fresh King Oyster Mushroom 200g',129,50,79,'100% pure king oyster mushroom| Fresh & Organic|','active','uploads/products/king_oyster.jpg','2025-06-29 08:20:59','2025-07-14 12:00:39'),(19,'Fresh Milky Mushroom 200g',129,50,79,'100% pure milky mushroom | Fresh & Organic|','active','uploads/products/milky_mushroom.jpg','2025-06-29 08:27:27','2025-07-14 12:01:38'),(20,'Dried Cordycep Mushroom 10g ',2299,300,1999,'cordycep militaries mushroom also called as stamina power house ','active','uploads/products/cordycep_mushroom.jpg','2025-06-29 08:49:49','2025-07-14 12:03:13'),(22,'Fresh Pink Oyster Mushroom 200g',129,50,79,'100% pure pink oyster mushroom| Fresh & Organic|','active','uploads/products/pink_oyster.jpg','2025-06-29 09:05:02','2025-07-14 11:54:56'),(23,'Dried Genoderma Mushroom 500g',3999,300,3699,'100% pure dried Genoderma lucidam mushroom| Medicinal Value High |','active','uploads/products/genodarma_mushroom.jpg','2025-06-30 11:57:29','2025-09-02 16:02:34'),(24,'Dried Oyster Mushroom 500g',1199,300,899,'100% pure dried white oyster mushroom | Medicinal Value High|','active','uploads/products/dry_oyster_mushroom.jpg','2025-06-30 12:01:16','2025-07-14 12:07:01'),(25,'Oyster Mushroom Powder 500g',1499,300,1199,'100% pure white oyster mushroom powder | Source of Vitamin D |','active','uploads/products/oyster_mushroom_powder.jpg','2025-06-30 12:03:10','2025-07-14 12:11:22'),(26,'Oyster Mushroom Capsule 60qnt',599,250,349,'100% pure white oyster mushroom powder capsules| Source of Vitamin D|','active','uploads/products/oyster_mushroom_capsule.jpg','2025-06-30 12:05:56','2025-07-14 12:12:22'),(27,'Cordycep Mushroom Culture Tubes ',2299,400,1899,'100% pure and fresh cordycep mushroom culture tube | per tube |','active','uploads/products/cordycep_mushroom_culture_tubes.jpg','2025-06-30 12:09:20','2025-07-14 12:16:03'),(28,'Button Mushroom Pickle 500g',299,50,249,'100% pure and fresh botton mushroom pickle| Fresh & Organic|','active','uploads/products/botton_mushroom_pickle.jpg','2025-06-30 12:12:10','2025-09-02 16:01:30'),(29,'Button Mushroom Spawn 1kg ',199,80,119,'100% pure and fresh botton mushroom Spawn| Grow Botton Mushroom 😊|','active','uploads/products/botton_oyster_spawn.jpg','2025-06-30 12:14:03','2025-09-02 16:01:04'),(30,'Oyster Mushroom Spawn 1kg ',199,80,119,'100% pure and fresh Oyster mushroom Spawn| Grow Oyster all Varieties|','active','uploads/products/botton_oyster_spawn.jpg','2025-06-30 12:16:36','2025-07-14 12:18:44'),(31,'Milky Mushroom Spawn 1kg ',199,80,119,'100% pure and fresh Milky Mushroom Spawn| Grow your Milky 🤭|','active','uploads/products/botton_oyster_spawn.jpg','2025-06-30 12:21:33','2025-07-14 12:24:12'),(32,'Button Mushroom Plastic Bags per packet ',199,20,179,'Botton Mushroom Plastic Bags per packet 60 plastic bags','active','uploads/products/plastic_bags.jpg','2025-06-30 12:25:18','2025-09-02 16:04:25'),(33,'Oyster Mushroom Plastic Bags per packet ',199,20,179,'Oyster Mushroom Plastic Bags per packet 60 plastic bags ','active','uploads/products/1d137b2d-eb42-4692-ac87-10ab66c523c8.jpg','2025-06-30 12:26:48','2025-09-02 16:04:05'),(34,'Formaline Sterilize Liquid 1ltr',199,50,149,'100% pure and original formaline Sterilize Liquid ','active','uploads/products/formalin.jpg','2025-06-30 12:29:31','2025-07-14 12:51:15'),(35,'Button Mushroom Compost Bags ',179,50,129,'100% fresh Botton Mushroom compost bags | per bag |','active','uploads/products/botton_mushroom_compost_bags.jpg','2025-06-30 12:36:05','2025-09-02 16:00:21'),(36,'Oyster Mushroom Compost Bags ',119,50,69,'100% pure and fresh Oyster mushroom Compost Bags| per bag |','active','uploads/products/oyster_mushroom_compost_bags.jpg','2025-06-30 12:38:13','2025-07-14 12:14:39');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sliders`
--

DROP TABLE IF EXISTS `sliders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sliders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(255) NOT NULL,
  `image` varchar(255) NOT NULL,
  `status` enum('active','inactive') DEFAULT NULL,
  `created_at` datetime DEFAULT (now()),
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `ix_sliders_id` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sliders`
--

LOCK TABLES `sliders` WRITE;
/*!40000 ALTER TABLE `sliders` DISABLE KEYS */;
INSERT INTO `sliders` VALUES (1,'Grow Fresh, Eat Pure','Organic mushroom farming made simple and sustainable.','uploads/slider_images/slider.jpg','active','2025-05-15 21:13:15','2025-07-14 14:57:44'),(2,'From Spore to Success','Master the art of mushroom cultivation with our expert training and resources.','uploads/slider_images/slider1.jpg','active','2025-05-15 21:13:15','2025-07-14 15:02:01'),(3,'Harvest Health Naturally','Supplying fresh, chemical-free mushrooms straight from our farm to your plate.','uploads/slider_images/wp12604968-mushroom-autumn-wallpapers.jpg','active','2025-05-15 21:13:15','2025-09-02 06:21:29');
/*!40000 ALTER TABLE `sliders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `trainers`
--

DROP TABLE IF EXISTS `trainers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `trainers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `designation` varchar(100) NOT NULL,
  `mobile_number` varchar(15) NOT NULL,
  `twitter_link` varchar(255) DEFAULT NULL,
  `fb_link` varchar(255) DEFAULT NULL,
  `linkedin_link` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT (now()),
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `ix_trainers_id` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `trainers`
--

LOCK TABLES `trainers` WRITE;
/*!40000 ALTER TABLE `trainers` DISABLE KEYS */;
INSERT INTO `trainers` VALUES (1,'Mr. Somesh Sharma ','Co-Founder','8504893778','https://www.instagram.com/','https://www.instagram.com/','https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app','1752511037.752287_someshsharma_team.jpg','2025-05-16 02:52:37','2025-09-01 11:22:57'),(2,'Dr. Rajkumar Sharma','Co-Founder','8504893778','https://www.instagram.com/','https://www.instagram.com/','https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app','1752513951.645127_rajkumarsharma_team.jpg','2025-05-16 02:52:37','2025-09-01 11:24:02'),(3,'Mr. Deepak Kumawat ','Managing & Support ','7727880048','https://www.instagram.com/','https://www.instagram.com/','','1752511456.772381_deepakkumawat_team.jpg','2025-05-16 02:52:37','2025-07-14 15:13:37');
/*!40000 ALTER TABLE `trainers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `mobile` varchar(15) NOT NULL,
  `age` int DEFAULT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `role` varchar(20) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `mobile` (`mobile`),
  UNIQUE KEY `ix_users_email` (`email`),
  KEY `ix_users_id` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Deepak','Kumawat','deepakkumawat1751@gmail.com','$2b$12$aXjJPH6rMvVbEvclyhqCoOfd8Gee0gH8ZTgwDawWQ8eRk/3yCT0lW','7727880048',25,'male','admin','2025-05-16 01:01:18',NULL),(2,'deepak','kumawat','deepakkumawat1752@gmail.com','$2b$12$jdrJO/81Gi4LILnh9uqXIe7TSEjyIhkcPybDt/35vEmz2W.GuziYG','7727880068',24,'Male','customer','2025-05-16 11:00:25',NULL),(3,'deepak','kumawat','deepakkumawat175@gmail.com','$2b$12$WZVgPW0EsKe31WTXL32jdOoP4tCLmWw0BIMYfxk8G1UVDx/c54UFm','8727880048',23,'Male','customer','2025-06-01 04:44:23',NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!50112 SET @disable_bulk_load = IF (@is_rocksdb_supported, 'SET SESSION rocksdb_bulk_load = @old_rocksdb_bulk_load', 'SET @dummy_rocksdb_bulk_load = 0') */;
/*!50112 PREPARE s FROM @disable_bulk_load */;
/*!50112 EXECUTE s */;
/*!50112 DEALLOCATE PREPARE s */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-10-31  5:44:01
