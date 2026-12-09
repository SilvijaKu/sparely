-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 09, 2026 at 09:22 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sparely`
--

-- --------------------------------------------------------

--
-- Table structure for table `kategorijos`
--

CREATE TABLE `kategorijos` (
  `kategorijos_id` int(11) NOT NULL,
  `pavadinimas` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `kategorijos`
--

INSERT INTO `kategorijos` (`kategorijos_id`, `pavadinimas`) VALUES
(1, 'Variklio dalys'),
(2, 'Pavarų dėžės'),
(3, 'Važiuoklė'),
(4, 'Stabdžių sistema'),
(5, 'Kėbulo dalys'),
(6, 'Salono dalys'),
(7, 'Elektros įranga'),
(8, 'Apšvietimas'),
(9, 'Ratai ir padangos'),
(10, 'Kitos dalys');

-- --------------------------------------------------------

--
-- Table structure for table `markes`
--

CREATE TABLE `markes` (
  `markes_id` int(11) NOT NULL,
  `pavadinimas` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `markes`
--

INSERT INTO `markes` (`markes_id`, `pavadinimas`) VALUES
(1, 'BMW'),
(2, 'Audi'),
(3, 'Volkswagen'),
(4, 'Mercedes-Benz'),
(5, 'Toyota');

-- --------------------------------------------------------

--
-- Table structure for table `modeliai`
--

CREATE TABLE `modeliai` (
  `modelio_id` int(11) NOT NULL,
  `markes_id` int(11) NOT NULL,
  `pavadinimas` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `modeliai`
--

INSERT INTO `modeliai` (`modelio_id`, `markes_id`, `pavadinimas`) VALUES
(1, 1, '3 serija'),
(2, 1, '5 serija'),
(3, 1, '7 serija'),
(4, 2, 'A3'),
(5, 2, 'A4'),
(6, 2, 'A6'),
(7, 3, 'Golf'),
(8, 3, 'Passat'),
(9, 4, 'C klasė'),
(10, 4, 'E klasė'),
(11, 5, 'Corolla'),
(12, 5, 'Avensis');

-- --------------------------------------------------------

--
-- Table structure for table `nuotraukos`
--

CREATE TABLE `nuotraukos` (
  `nuotraukos_id` int(11) NOT NULL,
  `skelbimo_id` int(11) NOT NULL,
  `failo_kelias` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `skelbimai`
--

CREATE TABLE `skelbimai` (
  `skelbimo_id` int(11) NOT NULL,
  `vartotojo_id` int(11) NOT NULL,
  `modelio_id` int(11) NOT NULL,
  `variklio_id` int(11) DEFAULT NULL,
  `kategorijos_id` int(11) NOT NULL,
  `pavadinimas` varchar(100) NOT NULL,
  `aprasymas` text NOT NULL,
  `kaina` decimal(10,2) NOT NULL,
  `metai` smallint(6) NOT NULL,
  `bukle` varchar(20) NOT NULL,
  `miestas` varchar(50) NOT NULL,
  `busena` varchar(20) NOT NULL DEFAULT 'Tikrinamas',
  `ikelimo_data` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `varikliai`
--

CREATE TABLE `varikliai` (
  `variklio_id` int(11) NOT NULL,
  `modelio_id` int(11) NOT NULL,
  `pavadinimas` varchar(50) NOT NULL,
  `galia_kw` int(11) NOT NULL,
  `nuo_metai` smallint(6) DEFAULT NULL,
  `iki_metai` smallint(6) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `varikliai`
--

INSERT INTO `varikliai` (`variklio_id`, `modelio_id`, `pavadinimas`, `galia_kw`, `nuo_metai`, `iki_metai`) VALUES
(1, 2, '520d', 120, 2005, 2007),
(2, 2, '530d', 160, 2003, 2005),
(3, 2, '535d', 200, 2004, 2007),
(4, 1, '320d', 170, 2004, 2012),
(5, 3, '730d', 170, 2004, 2012),
(6, 4, '2.0 TDI', 103, 2004, 2012),
(7, 5, '2.0 TDI', 103, 2004, 2012),
(8, 6, '2.0 TDI', 103, 2004, 2012),
(9, 7, '1.9 TDI', 77, 2004, 2012),
(10, 8, '1.9 TDI', 77, 2004, 2012),
(11, 9, '220 CDI', 110, 2004, 2012),
(12, 10, '220 CDI', 110, 2004, 2012),
(13, 11, '2.0 D-4D', 93, 2004, 2012),
(14, 12, '2.0 D-4D', 93, 2004, 2012);

-- --------------------------------------------------------

--
-- Table structure for table `vartotojai`
--

CREATE TABLE `vartotojai` (
  `vartotojo_id` int(11) NOT NULL,
  `vardas` varchar(50) NOT NULL,
  `pavarde` varchar(50) NOT NULL DEFAULT '',
  `el_pastas` varchar(100) NOT NULL,
  `slaptazodis` varchar(255) NOT NULL,
  `telefonas` varchar(20) NOT NULL DEFAULT '',
  `role` varchar(20) NOT NULL DEFAULT 'vartotojas',
  `reg_data` date NOT NULL,
  `busena` varchar(20) NOT NULL DEFAULT 'Aktyvus'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `kategorijos`
--
ALTER TABLE `kategorijos`
  ADD PRIMARY KEY (`kategorijos_id`);

--
-- Indexes for table `markes`
--
ALTER TABLE `markes`
  ADD PRIMARY KEY (`markes_id`);

--
-- Indexes for table `modeliai`
--
ALTER TABLE `modeliai`
  ADD PRIMARY KEY (`modelio_id`),
  ADD KEY `markes_id` (`markes_id`);

--
-- Indexes for table `nuotraukos`
--
ALTER TABLE `nuotraukos`
  ADD PRIMARY KEY (`nuotraukos_id`),
  ADD KEY `skelbimo_id` (`skelbimo_id`);

--
-- Indexes for table `skelbimai`
--
ALTER TABLE `skelbimai`
  ADD PRIMARY KEY (`skelbimo_id`),
  ADD KEY `vartotojo_id` (`vartotojo_id`),
  ADD KEY `modelio_id` (`modelio_id`),
  ADD KEY `variklio_id` (`variklio_id`),
  ADD KEY `kategorijos_id` (`kategorijos_id`);

--
-- Indexes for table `varikliai`
--
ALTER TABLE `varikliai`
  ADD PRIMARY KEY (`variklio_id`),
  ADD KEY `modelio_id` (`modelio_id`);

--
-- Indexes for table `vartotojai`
--
ALTER TABLE `vartotojai`
  ADD PRIMARY KEY (`vartotojo_id`),
  ADD UNIQUE KEY `el_pastas` (`el_pastas`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `kategorijos`
--
ALTER TABLE `kategorijos`
  MODIFY `kategorijos_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `markes`
--
ALTER TABLE `markes`
  MODIFY `markes_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `modeliai`
--
ALTER TABLE `modeliai`
  MODIFY `modelio_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `nuotraukos`
--
ALTER TABLE `nuotraukos`
  MODIFY `nuotraukos_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `skelbimai`
--
ALTER TABLE `skelbimai`
  MODIFY `skelbimo_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `varikliai`
--
ALTER TABLE `varikliai`
  MODIFY `variklio_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `vartotojai`
--
ALTER TABLE `vartotojai`
  MODIFY `vartotojo_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `modeliai`
--
ALTER TABLE `modeliai`
  ADD CONSTRAINT `modeliai_ibfk_1` FOREIGN KEY (`markes_id`) REFERENCES `markes` (`markes_id`);

--
-- Constraints for table `nuotraukos`
--
ALTER TABLE `nuotraukos`
  ADD CONSTRAINT `nuotraukos_ibfk_1` FOREIGN KEY (`skelbimo_id`) REFERENCES `skelbimai` (`skelbimo_id`) ON DELETE CASCADE;

--
-- Constraints for table `skelbimai`
--
ALTER TABLE `skelbimai`
  ADD CONSTRAINT `skelbimai_ibfk_1` FOREIGN KEY (`vartotojo_id`) REFERENCES `vartotojai` (`vartotojo_id`),
  ADD CONSTRAINT `skelbimai_ibfk_2` FOREIGN KEY (`modelio_id`) REFERENCES `modeliai` (`modelio_id`),
  ADD CONSTRAINT `skelbimai_ibfk_3` FOREIGN KEY (`variklio_id`) REFERENCES `varikliai` (`variklio_id`),
  ADD CONSTRAINT `skelbimai_ibfk_4` FOREIGN KEY (`kategorijos_id`) REFERENCES `kategorijos` (`kategorijos_id`);

--
-- Constraints for table `varikliai`
--
ALTER TABLE `varikliai`
  ADD CONSTRAINT `varikliai_ibfk_1` FOREIGN KEY (`modelio_id`) REFERENCES `modeliai` (`modelio_id`);
SET FOREIGN_KEY_CHECKS=1;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
