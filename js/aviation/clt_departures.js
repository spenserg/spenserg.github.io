clt_departures = function (arvl = "XXX", tail = null, ac_type = null, result = "") {
	switch(arvl) {
		case "ABE": // CLT-ABE // Updated 03-21-2026
			result += "<!-- Updated 03-21-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA COURG BAMMY T299 DUMMR KABE\" readonly>"; // CDR RP
			// result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-21-2026
			result += "<!-- Verified with ATCSCC on 03-21-2026 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB JST MIP KABE\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII THEOO COURG BAMMY T299 DUMMR KABE\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA COURG BAMMY T299 DUMMR KABE\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ PSB MIP KABE\" readonly>";
			break;
		case "ABQ": // CLT-ABQ // Updated 10-22-2025
			result += "<!-- Updated 10-22-2025 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 10-22-2025
			result += "<br/><br/>TUL: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL MMB TAMEY SNDIA4 KABQ\" readonly>";
			result += "<br/>IRW: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY GQO KM30M MEM KM30I KOMMA J6 TCC KIIDD COLTR4 KABQ\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 STL Q176 TOTOE TAMEY SNDIA4 KABQ\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK SPS J72 TXO RECKN COLTR4 KABQ\" readonly>";
			result += "<br/><br/>North via SPI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN VHP J80 MCI J24 SLN J102 ALS DATME SNDIA4 KABQ\" readonly>";
			result += "<br/>South via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q22 GUSTI IAH J86 JCT J15 INK FANGZ LZZRD4 KABQ\" readonly>";
			result += "<br/><br/>South/ZTL Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS CAE SAV AMG DEFUN J2 IAH J86 JCT J15 INK FANGZ LZZRD4 KABQ\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// KCLT BNA J46 TUL J78 TCC MIERA2 KABQ
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 10-22-2025
			break;
/*
		case "ACY": // CLT-ACY // Updated 02-20-2025
			result += "<!-- Updated 02-20-2025 -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT DURST1 AUDII BBDOL KRABY BUKYY JAYBO SIE KACY\" readonly>"; // CDR RP
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL RDU LVL RIC SIE KACY\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 02-20-2025
			result += "<!-- Verified with ATCSCC on 02-20-2025 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM SITTR Q34 GVE Q127 BUKYY JAYBO SIE KACY\" readonly>";
			result += "<br/>KR<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS PSK ASBUR DENNY MAULS Q34 GVE Q127 BUKYY JAYBO SIE KACY\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII BBDOL KRABY BUKYY JAYBO SIE KACY\" readonly>";
			result += "<br/>W1<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 GVE Q127 BUKYY JAYBO SIE KACY\" readonly>";
			result += "<br/>W2<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ JST HAR DQO SIE KACY\" readonly>";
			break;
*/
		case "AGS": // CLT-AGS // Updated 05-07-2026
			result += "<!-- Updated 05-07-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT IRQ KAGS\" readonly>"; // CDR RP
			result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY KAGS\" readonly>"; // CDR ES
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY FLO CAE KAGS\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 05-07-2026
			result += "<!-- Verified with ATCSCC on 05-07-2026 -->";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY KAGS\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY FLO CAE KAGS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT IRQ KAGS\" readonly>";
			break;
		case "ALB": // CLT-ALB // Updated 02-18-2026
			result += "<!-- Updated 02-18-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND TRUDE T463 CANAN KALB\" readonly>"; // CDR RP
			result += "<br/><b>CDR RP uses .. TRUDE V487 CANAN KALB<\/b>";
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KCLT DURST1 AUDII BBOBO DANGR Q22 LLUND TRUDE V487 CANAN KALB\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD JHW Q82 LOXXE KALB\" readonly>"; // CDR JJ
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\"; value=\"KCLT DURST1 AUDII FAK BRV AML J220 MICAH RKA KALB\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 02-18-2026
			result += "<!-- Verified with ATCSCC on 02-18-2026 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD JHW Q82 LOXXE KALB\" readonly>";
			result += "<br/>KR<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS PSB CFB J190 RKA KALB\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND TRUDE V487 CANAN KALB\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ PSB CFB J190 RKA KALB\" readonly>";
			break;
		case "ATL": // CLT-ATL // Updated 12-11-2025
			result += "<!-- Updated 12-11-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 TNSLY LEAVI OZZZI2 KATL\" readonly>"; // CDR RP
			result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT SKWKR JJEDI4 KATL\" readonly>"; // CDR B1
			result += "<br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD PUPDG ONDRE1 KATL\" readonly>"; // CDR WE
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"CLT CLT3 HARAY ODF ONDRE ONDRE1 KATL\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 12-11-2025
			result += "<!-- Verified with ATCSCC on 12-11-2025 -->";
			result += "<br/>B1<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT SKWKR JJEDI4 KATL\" readonly>";
			result += "<br/>B2<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT SKWKR SITTH3 KATL\" readonly>";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN STRWY ONDRE1 KATL\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO BENBY PUPDG ONDRE1 KATL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 TNSLY LEAVI OZZZI2 KATL\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD PUPDG ONDRE1 KATL\" readonly>";
			break;
		case "AUS": // CLT-AUS // Updated 03-21-2026
			result += "<!-- Updated 03-21-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR JAMMR MERDN LCH LUKKN WLEEE7 KAUS\" readonly>"; // CDR RP
			result += "<br/><b>Coastal Wx: <\/b> .. <input style=\"width:27em\" value=\"THRSR VLKNN Q30 HRISN SQS EIC WINDU SEWZY6 KAUS\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 ARG FSM BROBB WINDU SEWZY6 KAUS\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ GARTS LCH WEEED WLEEE7 KAUS\" readonly>";
			result += "<br/><br/>North/ZME Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE IIU J78 TUL CVE WINDU SEWZY6 KAUS\" readonly>";
			result += "<br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM AMG CABLO DEFUN J2 LCH LUKKN WLEEE7 KAUS\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 HARAY SPA LGC MEI MHZ AEX IAH BITER9 KAUS\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-21-2026
			result += "<!-- Verified with ATCSCC on 03-21-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY LCH LUKKN WLEEE7 KAUS\" readonly>";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA ELD EIC WINDU SEWZY6 KAUS\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM RAMRD LCH LUKKN WLEEE7 KAUS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR JAMMR MERDN LCH LUKKN WLEEE7 KAUS\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR YOCKY Q68 LITTR TXK ACT BLEWE5 KAUS\" readonly>";
			break;
		case "AVL": // CLT-AVL // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route: (Avg FL100)</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN KAVL\" readonly>"; // CDR RP
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY SUG KAVL\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO BENBY KAVL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN KAVL\" readonly>";
			break;
		case "AVP": // CLT-AVP // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA COURG LOYDD GAAPP LVZ KAVP\" readonly>"; // CDR RP
			// TODO East/West zdc avoid
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV CEMEX HVQ PSB MIP LVZ KAVP\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE DILNN AML HAR LVZ KAVP\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII THEOO COURG LOYDD GAAPP LVZ KAVP\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA COURG LOYDD GAAPP LVZ KAVP\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ ESL COURG LOYDD GAAPP LVZ KAVP\" readonly>";
			break;
		case "BDL": // CLT-BDL // Updated 03-21-2026
			result += "<!-- Updated 03-21-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 RBV Q419 DPK DPK3 KBDL\" readonly>"; // CDR RP
			result += "<br/><br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY Q71 PSB ARRKK STELA1 KBDL\" readonly>";
			result += "<br/><br/>MICAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK AML J220 MICAH Q227 KONJE J190 ALB STELA1 KBDL\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL RDU LVL ENO RBV JFK DPK DPK3 KBDL\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-21-2026
			result += "<!-- Verified with ATCSCC on 03-21-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 HNN DURRI WWSHR Q29 JHW Q82 MEMMS WILET STELA1 KBDL\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY PANDY Q109 YURCK Q97 PAACK JAMIE Q133 JFK DPK DPK3 KBDL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 RBV Q419 DPK DPK3 KBDL\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 RBV Q419 DPK DPK3 KBDL\" readonly>";
			break;
		case "BGR": // CLT-BGR // Updated 02-01-2025
			result += "<!-- Updated 02-01-2025 -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 FOXWD BOS KBGR\" readonly>";
			result += "<br/><br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR GEFFS Q71 PSB RKA KRAZZ Q29 CABCI RANGY BGR KBGR\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 03-06-2026
			break;
		case "BHM": // CLT-BHM // Updated 07-30-2025
			result += "<!-- Updated 07-30-2025 MP -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR KIOSK KBHM\" readonly>";
			result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY HERKO KBHM\" readonly>"; // CDR BE
			result += "<br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR BNA VLKNN KBHM\" readonly>"; // Based on CDR WE
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 DEBIE RMG KBHM\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 07-30-2025
			result += "<!-- Verified with ATCSCC on 07-30-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY HERKO KBHM\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO VXV DIODE KBHM\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR KIOSK KBHM\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR GQO DIODE KBHM\" readonly>";
			break;
		case "BNA": // CLT-BNA // Updated 02-14-2026
			result += "<!-- Updated 02-14-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET EDDDY SWFFT3 KBNA\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD TONIO CUTRR PASLY5 KBNA\" readonly>";
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT THRSR SWFFT3 KBNA\" readonly>"; // CDR BE
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 HARAY BRAYN REWET VXV KBNA\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 02-14-2026
			result += "<!-- Verified with ATCSCC on 02-14-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT THRSR SWFFT3 KBNA\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR SWFFT3 KBNA\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM VHP TONES RYYMN4 KBNA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET EDDDY SWFFT3 KBNA\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ DEWAK CUTRR PASLY5 KBNA\" readonly>";
			break;
		case "BOS": // CLT-BOS // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 RBV Q419 JFK ROBUC3 KBOS\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 RDU PAACK JAMIE Q133 JFK ROBUC3 KBOS\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE APE WWSHR Q29 JHW Q82 PONCT JFUND2 KBOS\" readonly>"; // CDR JJ
			result += "<br/><br/>FLORIDA TO NE 3: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 OCASE ROD KLYNE Q29 JHW Q82 PONCT JFUND2 KBOS\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL RDU RIC ENO RBV JFK ORW7 KBOS\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-24-2026
			result += "<!-- Verified with ATCSCC on 06-24-2026 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE APE WWSHR Q29 JHW Q82 PONCT JFUND2 KBOS\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY PANDY Q109 YURCK Q97 PAACK JAMIE Q133 JFK ROBUC3 KBOS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 RBV Q419 JFK ROBUC3 KBOS\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 RBV Q419 JFK ROBUC3 KBOS\" readonly>";
			break;
		case "BTV": // CLT-BTV // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA ESL PSB RAHKS LAGGS BTV KBTV\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 TYI JAMIE CONFR Q133 LLUND CAM KBTV\" readonly>"; // CDR BA
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR GEFFS Q71 PSB RKA KBTV\" readonly>"; // CDR WE
			// result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 TYI JAMIE Q133 CAM GRNMT BTV KBTV\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA ESL PSB RAHKS LAGGS BTV KBTV\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR GEFFS Q71 PSB RAHKS LAGGS BTV KBTV\" readonly>";
			break;
		case "BUF": // CLT-BUF // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS EWC DKK KBUF\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN LEONI WEVEL KBUF\" readonly>"; // CDR KL
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE ECB APE DKK WOZEE KBUF\" readonly>"; // Based on CDR JJ
			// result += "<br/><br/><b>Non RNAV</b>"; TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA RINTE KLYNE Q29 JHW DKK WOZEE KBUF\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE TONIO Q67 HNN EWC KBUF\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN LEONI WEVEL KBUF\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS EWC DKK KBUF\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ AIR JHW DKK WOZEE KBUF\" readonly>";
			break;
		case "BWI": // CLT-BWI // Updated 11-13-2026
			result += "<!-- Updated 11-13-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT DURST1 AUDII THHMP RAVNN9 KBWI\" readonly>"; // CDR RP
			result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 DIZNY WHOOS Y494 SILLY LYNUS B24 SIE LAFLN MIIDY4 KBWI\" readonly>";
			result += "<br/>West (FL230 to PSK)<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT KRITR9 FILDS PSK JOOEY RAVNN9 KBWI\" readonly>"; // CDR KR
			result += "<br/><br/>West via CMH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE APE KEMAN ANTHM5 KBWI\" readonly>"; // CDR JJ
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT RDU RIC RIPKN2 KBWI\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 11-13-2026
			result += "<!-- Verified with ATCSCC on 11-13-2026 -->";
			result += "<br/>BZ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV CEMEX KONGO Q34 SITTR CJAAE RAVNN9 KBWI\" readonly>";
			result += "<br/>JJ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE APE KEMAN ANTHM5 KBWI\" readonly>";
			result += "<br/>KR<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS PSK JOOEY RAVNN9 KBWI\" readonly>";
			result += "<br/>KW<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC FLO RDU GOOOB THHMP RAVNN9 KBWI\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII THHMP RAVNN9 KBWI\" readonly>";
			result += "<br/>WE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR CJAAE RAVNN9 KBWI\" readonly>";
			break;
		case "CAE": // CLT-CAE // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL100):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS CAE KCAE\" readonly>"; // CDR RP
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 BUCKL KCAE\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA FAY CAE KCAE\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 ESTRR DEBIE IRQ CAE KCAE\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS CAE KCAE\" readonly>";
			break;
/* CAK DISCONTINUED // 07-02-2026
		case "CAK": // CLT-CAK // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY JPU ZZIPS1 KCAK\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN ATWOO MGOOD ZZIPS ZZIPS1 KCAK\" readonly>"; // CDR KL
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO JONEN SPOCC HUUVR1 KCAK\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE TONIO JONEN SPOCC HUUVR1 KCAK\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN ATWOO MGOOD ZZIPS ZZIPS1 KCAK\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY JPU ZZIPS1 KCAK\" readonly>";
			break;
*/
		case "CHS": // CLT-CHS // Updated 11-13-2026
			result += "<!-- Updated 11-13-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL180):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM OSPRI7 KCHS\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 BATTA POB MRPIT AMYLU3 KCHS\" readonly>";
			result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY IRQ OSPRI7 KCHS\" readonly>"; // CDR ES
			result += "<br/><br/>SW Arrival<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MCN DEQUE BAGGY4 KCHS\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT BOWMA KCHS\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 11-13-2026
			result += "<!-- Verified with ATCSCC on 11-13-2026 -->";
			result += "<br/>BA<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 NUTZE ISO RAPZZ AMYLU3 KCHS\" readonly>";
			result += "<br/>ES<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY IRQ OSPRI7 KCHS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM OSPRI7 KCHS\" readonly>";
			break;
		case "CID": // CLT-CID // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-24-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE HYK TTH CMI MZV KCID\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN ROD J149 FWA JOT KCID\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 ARG SGF IRK KCID\" readonly>";
			result += "<br/><br/>South via VUZ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 LIT SGF IRK KCID\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 NALEY HNN ROD J149 FWA JOT KCID\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-24-2026
			result += "<!-- Verified with ATCSCC on 06-24-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV IIU CMI MZV KCID\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE HYK TTH CMI MZV KCID\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HYK TTH CMI MZV KCID\" readonly>";
			break;
		case "CLE": // CLT-CLE // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY JANYS ROLLN2 KCLE\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN LEONI J211 JST UPPRR TRYBE4 KCLE\" readonly>"; // CDR KL
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV IIU DRUGA ROKNN4 KCLE\" readonly>"; // CDR BZ
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 GANTS GSO BKW HVQ JANYS ROLLN2 KCLE\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV IIU DRUGA ROKNN4 KCLE\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE JANYS ROLLN2 KCLE\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN LEONI J211 JST UPPRR TRYBE4 KCLE\" readonly>";
			result += "<br/>RP<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY JANYS ROLLN2 KCLE\" readonly>";
			break;
		case "CMH": // CLT-CMH // Updated 03-24-2026
			result += "<!-- Updated 03-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route: (Avg FL300)</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN SCRLT SCRLT3 KCMH\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY AIR CLPRR4 KCMH\" readonly>"; // CDR KL
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV GETTA JAKTZ2 KCMH\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 NALEY HVQ HNN TASKE BREMN KCMH\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-24-2026
			result += "<!-- Verified with ATCSCC on 03-24-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 JONEN MCGNS SCRLT3 KCMH\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM JADUB DUBLN1 KCMH\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY AIR CLPRR4 KCMH\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN SCRLT SCRLT3 KCMH\" readonly>";
			break;
		case "CVG": // CLT-CVG // Updated 09-06-2025
			result += "<!-- Updated 09-06-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM JAKIE7 KCVG\" readonly>";
			result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ BRROW GAVNN8 KCVG\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA KM42M TERGE SARGO5 KCVG\" readonly>";
			result += "<br/><br/>East via HVQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK GVE PERKS FAIIR GAVNN8 KCVG\" readonly>";
			result += "<br/>West via MEM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ MEM TERGE SARGO5 KCVG\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-25-2025
			result += "<!-- Verified with ATCSCC on 03-25-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV JAKIE6 KCVG\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VXV JAKIE6 KCVG\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK MOL FAIIR GAVNN7 KCVG\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM JAKIE6 KCVG\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD FAIIR GAVNN7 KCVG\" readonly>";
			break;
		case "DAB": // CLT-DAB // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 ROYCO Q85 LPERD TTHOR3 KDAB\" readonly>"; // CDR RP
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 HAMLN WURFL Q83 JEVED Q97 KENLL TTHOR KDAB\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO SLITT SMPRR Q85 LPERD TTHOR3 KDAB\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR NOKIE YANTI KYLEG TTHOR3 KDAB\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY SMPRR Q85 LPERD TTHOR3 KDAB\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 ROYCO Q85 LPERD TTHOR3 KDAB\" readonly>";
			break;
		case "DAY": // CLT-DAY // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 OCASE FLM KDAY\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 PSK HVQ KDAY\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV LODLL HICKS FIITZ KDAY\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM LODLL HICKS FIITZ KDAY\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY AIR APE DANEI3 KDAY\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE LODLL HICKS FIITZ KDAY\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ APE DANEI3 KDAY\" readonly>";
			break;
		case "DCA": // CLT-DCA // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL330):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT DURST1 AUDII WAVES CAPSS3 KDCA\" readonly>"; // CDR RP
			result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR TRUPS6 KDCA\" readonly>"; // CDR WE
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 JOTTA HENBY LYH GVE KDCA\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV KONGO Q34 SITTR TRUPS6 KDCA\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE APE AIR J34 BUCKO FRDMM7 KDCA\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC FLO RDU FUUFF WAVES CAPSS3 KDCA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII WAVES CAPSS3 KDCA\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR TRUPS6 KDCA\" readonly>";
			break;
		case "DEN": // CLT-DEN // Updated 11-14-2025
			result += "<!-- Updated 11-14-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA SGF ICT J28 GCK KIISS CLASH5 KDEN\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM J110 GCK KIISS CLASH5 KDEN\" readonly>"; // CDR RP
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL GCK KIISS CLASH5 KDEN\" readonly>";
			result += "<br/><br/>North/ZKC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM J24 VHP PIA KG66I WELKY Q90 HLC OATHE CLASH5 KDEN\" readonly>";
			result += "<br/>South/ZKC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH ZIGEE NIIXX4 KDEN\" readonly>";
			result += "<br/><br/>PNH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH ZIGEE NIIXX4 KDEN\" readonly>";
			result += "<br/>TUL 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL GCK KIISS CLASH5 KDEN\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BNA FAM J112 BUM J110 GCK DANDD1 KDEN\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 11-14-2025
			result += "<!-- Verified with ATCSCC on 11-14-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY MEM RZC PER GCK KIISS CLASH5 KDEN\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q116 SGF BUM J110 GCK KIISS CLASH5 KDEN\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM IIU J112 BUM J110 GCK KIISS CLASH5 KDEN\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM J110 GCK KIISS CLASH5 KDEN\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ IIU J112 BUM J110 GCK KIISS CLASH5 KDEN\" readonly>";
			break;
		case "DFW": // CLT-DFW // Updated 06-03-2025
			result += "<!-- Updated 06-03-2025 MP -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 06-03-2025
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN GQO MEM J66 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
			result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR RP
			result += "<br/>North: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE CVG STL J8 SGF J98 TUL KLAWW VKTRY2 KDFW\" readonly>";
			result += "<br/><br/>ZME/ZTL Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM AMG CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
			result += "<br/>SW Arr: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ SOCKK4 KDFW\" readonly>";
			// result += "<br/>DFW EAST 2: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ SOCKK4 KDFW\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 HARAY SPA RMG VUZ SQS YEAGR4 KDFW\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-10-2025
			result += "<!-- Verified with ATCSCC on 06-10-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY MEI AEX PNUTS BEREE3 KDFW\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM BWG LIT FEWWW SEEVR4 KDFW\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
			break;
		case "DSM": // CLT-DSM // Updated 02-19-2026
			result += "<!-- Updated 02-19-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J45 DSM KDSM\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN BVT BDF MZV IOW KDSM\" readonly>"; // Based on CDR JJ
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q116 SGF LMN KDSM\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 NALEY HNN ROD J149 FWA JOT IOW DSM KDSM\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 02-19-2026
			result += "<!-- Verified with ATCSCC on 02-19-2026 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM IIU ENL IRK V175 DSM KDSM\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA J45 DSM KDSM\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ ENL IRK V175 DSM KDSM\" readonly>";
			break;
		case "DTW": // CLT-DTW // Updated 09-13-2025
			result += "<!-- Updated 09-13-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD JAMOX BONZZ2 KDTW\" readonly>";
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY Q178 KOZAR BONZZ2 KDTW\" readonly>"; // CDR KL
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV IIU WWODD HANBL3 KDTW\" readonly>"; // CDR BZ
			result += "<br/><br/>DTW EAST: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM WWODD HANBL3 KDTW\" readonly>";			
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV J43 FLM DQN KDTW\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 09-13-2025
			result += "<!-- Verified with ATCSCC on 09-13-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV IIU WWODD HANBL3 KDTW\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB HNN SUBWY HTROD2 KDTW\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY Q178 KOZAR BONZZ2 KDTW\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD JAMOX BONZZ2 KDTW\" readonly>";
			break;
		case "ECP": // CLT-ECP // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA CABLO KECP\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR RSVLT EUF RRS KECP\" readonly>"; // CDR ES
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-06-2026
			result += "<!-- Verified with ATCSCC on 03-06-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS JROSS Q409 ISUZO ALLMA CABLO KECP\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR RSVLT EUF RRS KECP\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA CABLO KECP\" readonly>";
			break;
		case "EWR": // CLT-EWR // Updated 07-07-2025
			result += "<!-- Updated 07-07-2025 -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT DURST1 AUDII QUART PHLBO4 KEWR\" readonly>";
			result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD KLYNE Q29 DORET SLT FQM3 KEWR\" readonly>";
			result += "<br/>East/Full OW: <input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM DEDDY Y436 DIZNY WHOOS Y494 YAALE Y497 SUBBS CYN GXU RBV V249 METRO KEWR\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 NALEY PSK EKN IHD PSB FQM FQM3 KEWR\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 07-07-2025
			result += "<!-- Verified with ATCSCC on 07-07-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV ATUME Q71 KONGO Q34 GVE PHLBO4 KEWR\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD KLYNE Q29 DORET SLT FQM3 KEWR\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY RAYVO Q87 ALWZZ OGRAE Q99 QUART PHLBO4 KEWR\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII QUART PHLBO4 KEWR\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 GVE PHLBO4 KEWR\" readonly>";
			break;
		case "EYW": // CLT-EYW // Updated 05-03-2026
			result += "<!-- Updated 05-03-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC TEUFL Q75 ENEME FNTSY1 KEYW\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 EBAYY FNTSY1 KEYW\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ HONID Q81 BULZI KRAKN1 KEYW\" readonly>"; // Based on CDR ES
			result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 DIZNY JAZZI AR24 ZFP MAYKO FNTSY1 KEYW\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 05-03-2026
			result += "<!-- Verified with ATCSCC on 05-03-2026 -->";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR HONID Q81 TUNSL KEYW\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY ELLDE Q97 WOPNR Q93 LINEY Y262 TUNSL KEYW\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC TEUFL Q75 ENEME FNTSY1 KEYW\" readonly>";
			break;
		case "FLL": // CLT-FLL // Updated 08-29-2026
			result += "<!-- Updated 08-29-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 PRMUS CUUDA3 KFLL\" readonly>"; // CDR RP
			result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 OGGRE RAZZL Y291 MAJIK CUUDA3 KFLL\" readonly>";
			result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM ENEME TEEKY4 KFLL\" readonly>";
			result += "<br/><br/>West via MCN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MCN ZPLEN TEEKY4 KFLL\" readonly>"; // Based on CDR ES
			result += "<br/><br/>ZTL TO FL ESCAPE (Max FL190)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC REIDS ENEME TEEKY4 KFLL\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 TREAL TAY PIE FORTL9 KFLL\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 08-29-2026
			result += "<!-- Verified with ATCSCC on 08-29-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CAKET Q97 PRMUS CUUDA3 KFLL\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR ZPLEN TEEKY4 KFLL\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY CAKET Q97 PRMUS CUUDA3 KFLL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 PRMUS CUUDA3 KFLL\" readonly>";
			break;

// FSD skipped
// GPT skipped
// GRB skipped			

		case "GRR": // CLT-GRR // Updated 07-07-2025
			result += "<!-- Updated 07-07-2025 -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM FWA AZO KGRR\" readonly>";
			result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA PXV CPONE KGRR\" readonly>";
			result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J85 DJB J34 VIO KGRR\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 07-07-2025
			result += "<!-- Verified with ATCSCC on 07-07-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA PXV CPONE KGRR\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE FLM FWA AZO KGRR\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ MIE FWA AZO KGRR\" readonly>";
			break;
		case "GSO": // CLT-GSO // Updated 09-06-2026
			result += "<!-- Updated 09-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL090):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT IRVVV1 IRVVV KGSO\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 09-06-2026
			break;
		case "GSP": // CLT-GSP // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL100):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY SPA KGSP\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 HARAY SPA KGSP\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 03-11-2026
			break;
		case "HSV": // CLT-HSV // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET RQZ KHSV\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 NOONN SYI RQZ KHSV\" readonly>"; // CDR JJ
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN IRRTH KHSV\" readonly>"; // CDR ES
			result += "<br/><br/>North via LEX<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR SYI RQZ KHSV\" readonly>"; // CDR WE
			result += "<br/>South via MGM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY VUZ RQZ KHSV\" readonly>"; // CDR BE
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 DEBIE RMG RQZ KHSV\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY VUZ RQZ KHSV\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN IRRTH KHSV\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 NOONN SYI RQZ KHSV\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET RQZ KHSV\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR SYI RQZ KHSV\" readonly>";
			break;
		case "IAD": // CLT-IAD // Updated 10-12-2025
			result += "<!-- Updated 10-12-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT DURST1 AUDII DORRN CAVLR7 KIAD\" readonly>"; // CDR RP
			result += "<br/><b>Route fails below FL230 due to CAVLR chart min FL220 at PERKN<\/b>";
			result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KRITR9 FILDS PSK ROCKA BURTT KILMR OTTTO GIBBZ GIBBZ6 KIAD\" readonly>"; // CDR KR
			result += "<br/><br/>WATRS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO DEDDY Y436 DIZNY WHOOS Y494 HOBOH Y488 WEBBB Y484 YETTI Y495 CAMRN RBV HYPER1 KIAD\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 10-12-2025
			result += "<!-- Verified with ATCSCC on 10-12-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO JARLO GIBBZ6 KIAD\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB JARLO GIBBZ6 KIAD\" readonly>";
			result += "<br/>KR<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS PSK ROCKA BURTT KILMR OTTTO GIBBZ GIBBZ6 KIAD\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC FLO RDU BZNGA DORRN CAVLR7 KIAD\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII DORRN CAVLR7 KIAD\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD JARLO GIBBZ6 KIAD\" readonly>";
			break;
		case "IAH": // CLT-IAH // Updated 06-03-2025 // Mandatory Routes checked
			result += "<!-- Updated 06-03-2025 MP -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR SARKK AEX DOOBI3 KIAH\" readonly>";
			result += "<br/><b style=\"color:orange\">ZEEKK/GESNR okay too ...AEX ZEEKK3 KIAH (east flow) -or- ...AEX GESNR2 KIAH (west flow)<\/b>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC KF18I SWEUP ZEEKK3 KIAH\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM AMG CABLO DEFUN J2 SJI LINKK1 KIAH\" readonly>";
			result += "<br/><br/>North via MEM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN GQO MEM KF18I SWEUP ZEEKK3 KIAH\" readonly>";
			result += "<br/>North via TUL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL J87 CVE DRLLR5 KIAH\" readonly>";
			// result += "<br/><br/>DOOBI N/S: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR MGMRY CATLN Q56 SJI LINKK1 KIAH\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 DEBIE ODF RMG VUZ MHZ AEX OHIIO4 KIAH\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-03-2025
			result += "<!-- Verified with ATCSCC on 06-03-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY SJI LINKK1 KIAH\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM BWG LIT DHART SWEUP ZEEKK3 KIAH\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR SARKK AEX ZEEKK3 KIAH\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR YOCKY Q68 LITTR DHART SWEUP ZEEKK3 KIAH\" readonly>";
			break;
		case "ILM": // CLT-ILM // Updated 06-03-2025
			result += "<!-- Updated 06-03-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL170):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT LILLS6 LILLS V296 ILM KILM\" readonly>";
			result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC KILM\" readonly>"; // CDR KW
			// TODO North Route
			// result += "<br/><br/><b>Non RNAV</b>"; TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-03-2025
			result += "<!-- Verified with ATCSCC on 06-03-2025 -->";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC KILM\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS V296 ILM KILM\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 MAULS SBV V136 FAY V296 ILM KILM\" readonly>";
			break;
		case "IND": // CLT-IND // Updated 01-26-2026
			result += "<!-- Updated 01-26-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL340):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM HAGAL GIIBS4 KIND\" readonly>"; // Based on CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN PLASH SNKPT2 KIND\" readonly>"; // CDR WE
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA TERGE SMUKE3 KIND\" readonly>"; // Based on CDR BZ
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV J46 BNA J73 PXV RACYR6 KIND\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-26-2026
			result += "<!-- Verified with ATCSCC on 01-26-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA HAGAL GIIBS4 KIND\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY AIR RINTE SNKPT2 KIND\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE HAGAL GIIBS4 KIND\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN PLASH SNKPT2 KIND\" readonly>";
			break;
		 case "JAC": // CLT-JAC // Updated 10-22-2025
			result += "<!-- Updated 10-22-2025 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 10-22-2025
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE IIU J8 STL J24 MCI TKO LEWOY Q148 JUGIV DNW KJAC\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN BVT DBQ MCW J16 FSD J82 RAP JYMBO DNW KJAC\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA Q36 RZC PER GCK J154 DVV CKW DNW KJAC\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 10-22-2025
			break;

// CLT-JAN skipped

		case "JAX": // CLT-JAX // Updated 08-23-2025
			result += "<!-- Updated 08-23-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS ESENT LUNNI2 KJAX\" readonly>";
			result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT IRQ FINNE OHDEA2 KJAX\" readonly>";
			result += "<br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 OGGRE AR17 BAHAA AR5 JAWSS KJAX\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY CHS ESENT LUNNI2 KJAX\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 08-22-2025
			result += "<!-- Verified with ATCSCC on 08-22-2025 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS ESENT LUNNI2 KJAX\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR NOKIE DUCHY OHDEA2 KJAX\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY CHS ESENT LUNNI2 KJAX\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS ESENT LUNNI2 KJAX\" readonly>";
			break;
		case "JFK": // CLT-JFK // Updated 03-24-2026
			result += "<!-- Updated 03-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 TYI Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>"; // CDR RP
			result += "<br/><b>CDR RP is .. TYI ORF SAWED.. FAA Pref is ..TYI Q64 SAWED.. but its the same route<\/b>";
			result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM DEDDY Y436 DIZNY WHOOS Y494 YAALE Y495 CAMRN CAMRN5 KJFK\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>"; // CDR JJ
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL TYI ORF RADDS SIE CAMRN5 KJFK\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-24-2026
			result += "<!-- Verified with ATCSCC on 03-24-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV FLM ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 TYI ORF SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
			break;
		case "LAS": // CLT-LAS // Updated 06-29-2025
			result += "<!-- Updated 06-29-2025 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL MMB FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/>ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA ARG KF33E IRW J14 PNH J6 ZUN HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/><b>If weather ARG-RZC, replace /ARG KF33E/ with /KM33K/<\/b>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM J24 VHP J80 GLD J146 HBU J28 HVE GGAPP CHOWW4 KLAS\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK SPS J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 ABI J4 SSO ELLDA RKSTR4 KLAS\" readonly>";
			result += "<br/>North/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM J24 VHP RBS LEONG Q114 BUGGG GGAPP CHOWW4 KLAS\" readonly>";
			result += "<br/><br/>ABI: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC EIC J4 ABI CME J15 ABQ J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/>HNKER 1/2: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER TXO J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/>LAS NO DVC: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK BYP SPS J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BNA J46 TUL J78 IRW J74 TXO J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 04-08-2025
			result += "<!-- Verified with ATCSCC on 04-08-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY MEM ARG BUM J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN LIT J14 PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM FAM J112 BUM J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA LIT J14 PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR YOCKY BWG ARG FSM IRW PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
			break;
		case "LAX": // CLT-LAX // Updated 07-07-2025
			result += "<!-- Updated 07-07-2025 -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-07-2025
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL MMB FTI J8 GUP J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // Playbook TUL 1
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 STL Q176 CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
			result += "<br/><b>Jackal SUA active: .. J66 EWM J4 SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1<\/b>";
			result += "<br/><br/>North via STL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN VHP J80 MCI J24 SLN J102 ALS J44 RSK J10 FLG HIPPI GABBL HLYWD1 KLAX\" readonly>";
			result += "<br/>South via IAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q22 GUSTI IAH J86 ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
			result += "<br/>South/ZTL Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS CAE SAV AMG DEFUN J2 IAH J86 ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
			// result += "<br/><br/>ABI: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC EIC J4 ABI EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
			result += "<br/><br/>HNKR 1+2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER CNX J74 SJN J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
			result += "<br/>PNH 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			// result += "<br/>ROCKIES SOUTH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC EIC J4 ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BNA MEM J66 LIT J6 DRK J231 TNP BASET5 KLAX\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-10-2025
			result += "<!-- Verified with ATCSCC on 03-10-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY IGB LIT J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 LIT J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM BWG ARG FSM IRW J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA LIT J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR YOCKY LIT J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
			break;
		case "LEX": // CLT-LEX // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM KLEX\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ KLEX\" readonly>"; // CDR WE
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA HYK KLEX\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK MOL J24 HVQ HYK KLEX\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM KLEX\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ KLEX\" readonly>";
			break;
		case "LGA": // CLT-LGA // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR RP
			result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM DEDDY Y436 DIZNY WHOOS Y494 YAALE Y495 OWENZ FATON HOFFI KEYED BDR V433 KLGA\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY Q71 PSB MIP4 KLGA\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT RDU HPW HUBBS PXT KORRY4 KLGA\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-24-2026
			result += "<!-- Verified with ATCSCC on 06-24-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV FLM ROD KLYNE Q29 WWSHR TEESY Q186 WEVEL ETG MIP4 KLGA\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD KLYNE Q29 WWSHR TEESY Q186 WEVEL ETG MIP4 KLGA\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY RAYVO Q87 HURTS PROUD2 KLGA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 HURTS PROUD2 KLGA\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 GVE PROUD2 KLGA\" readonly>";
			break;
		case "LIT": // CLT-LIT // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 LIT KLIT\" readonly>"; // CDR RP
			// result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN GQO MEM J66 LIT KLIT\" readonly>";
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM RAMRD LIT KLIT\" readonly>"; // CDR JJ
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY VUZ J14 LIT KLIT\" readonly>"; // CDR BE
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 HARAY BRAYN GQO MEM J66 LIT KLIT\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY VUZ J14 LIT KLIT\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM RAMRD LIT KLIT\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 LIT KLIT\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ Q68 LITTR KLIT\" readonly>";
			break;
		case "MCI": // CLT-MCI // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-24-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA HUW KRTNY MHOMS3 KMCI\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 BOSIE LAPOW RUDDH3 KMCI\" readonly>";
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q116 SGF TYGER7 KMCI\" readonly>"; // CDR ES
			result += "<br/><br/>North via HVQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ VHP SPI BQS8 KMCI\" readonly>"; // CDR WE
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 DEBIE ODF GQO MKL ARG SGF TYGER7 KMCI\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-24-2026
			result += "<!-- Verified with ATCSCC on 06-24-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY IGB MEM J41 SGF TYGER7 KMCI\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q116 SGF TYGER7 KMCI\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE FLM J24 VHP J80 SPI BQS8 KMCI\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA ARG SGF TYGER7 KMCI\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ VHP SPI BQS8 KMCI\" readonly>";
			break;
		case "MCO": // CLT-MCO // Updated 03-24-2026
			result += "<!-- Updated 03-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 ROYCO Q85 LPERD SNFLD3 KMCO\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO SLITT SMPRR Q85 LPERD SNFLD3 KMCO\" readonly>"; // CDR BA
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR ZJAYX GRNCH5 KMCO\" readonly>"; // CDR ES
			result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 OGGRE Y289 BAHAA HIBAC ALYNA4 KMCO\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 HAMLN CAE SAV OMN BITHO7 KMCO\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-24-2026
			result += "<!-- Verified with ATCSCC on 03-24-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO SLITT SMPRR Q85 LPERD SNFLD3 KMCO\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR ZJAYX GRNCH5 KMCO\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY SMPRR Q85 LPERD SNFLD3 KMCO\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 ROYCO Q85 LPERD SNFLD3 KMCO\" readonly>";
			break;
		case "MDT": // CLT-MDT // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA COURG BAMMY T299 HAR KMDT\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII THEOO COURG BAMMY T299 HAR KMDT\" readonly>"; // CDR KL
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB AIR JST HAR KMDT\" readonly>"; // CDR JJ
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL RDU FAK BRV EMI KMDT\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-24-2026
			result += "<!-- Verified with ATCSCC on 06-24-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV AIR JST HAR KMDT\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB AIR JST HAR KMDT\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII THEOO COURG BAMMY T299 HAR KMDT\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA COURG BAMMY T299 HAR KMDT\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN AIR JST HAR KMDT\" readonly>";
			break;
		case "MEM": // CLT-MEM // Updated 01-29-2026
			result += "<!-- Updated 01-29-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL300/320):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA BLUZZ5 KMEM\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM RAMRD BLUZZ5 KMEM\" readonly>"; // CDR JJ
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN WASER VANZE3 KMEM\" readonly>"; // CDR ES
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BNA WLDER1 KMEM\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-29-2026
			result += "<!-- Verified with ATCSCC on 01-29-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC MGMRY VUZ WASER VANZE3 KMEM\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN WASER VANZE3 KMEM\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM RAMRD BLUZZ5 KMEM\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA BLUZZ5 KMEM\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ RAMRD BLUZZ5 KMEM\" readonly>";
			break;
		case "MGM": // CLT-MGM // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ KMGM\" readonly>"; // CDR RP
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER3 DEBIE AHN KMGM\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC MGMRY KMGM\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 NOONN VUZ KMGM\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ KMGM\" readonly>";
			break;
			break;
		case "MHT": // CLT-MHT // Updated 11-13-2026
			result += "<!-- Updated 11-13-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND SMYTH ROZZE3 KMHT\" readonly>"; // CDR RP
			result += "<br/><br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY Q71 PSB J49 HNK PONCT ROZZE3 KMHT\" readonly>";
			result += "<br/><br/>West via ROD<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD JHW Q82 PONCT ROZZE3 KMHT\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 11-13-2026
			result += "<!-- Verified with ATCSCC on 11-13-2026 -->";
			result += "<br/>BZ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV ECB AIR PSB PONCT ROZZE3 KMHT\" readonly>";
			result += "<br/>JJ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB AIR PSB PONCT ROZZE3 KMHT\" readonly>";
			result += "<br/>KW<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY PANDY Q109 YURCK Q97 PAACK JAMIE Q133 JFK LLUND SMYTH ROZZE3 KMHT\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND SMYTH ROZZE3 KMHT\" readonly>";
			result += "<br/>WE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ PSB PONCT ROZZE3 KMHT\" readonly>";
			break;
		case "MIA": // CLT-MIA // Updated 01-23-2026
			result += "<!-- Updated 01-23-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR RP
			result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 EBEAR DUUNK Y313 HOAGG BNFSH3 KMIA\" readonly>";
			result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT MCN HONID FROGZ5 KMIA\" readonly>";
			result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 NUTZE ECG AR8 OXANA L452 WILYY M203 SNAGY BNFSH3 KMIA\" readonly>";
			result += "<br/>West/Gulf<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA SQS J35 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 HAMLN CAE TAY PIE KMIA\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-23-2026
			result += "<!-- Verified with ATCSCC on 01-23-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO MRPIT CAKET Q97 DEBRL CSTAL3 KMIA\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR HONID FROGZ5 KMIA\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS RAEFO MRPIT CAKET Q97 DEBRL CSTAL3 KMIA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
			break;
		case "MKE": // CLT-MKE // Updated 10-14-2026
			result += "<!-- Updated 10-14-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM MACES VINNE BRAVE EXARR KMKE\" readonly>"; // Based on CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN APE CRL GETCH LYSTR SUDDS KMKE\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM IIU J89 MACES VINNE BRAVE EXARR KMKE\" readonly>";
			result += "<br/><br/>North via CLE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN LEJOY Q178 DJB J34 CRL PEGEE MKG SUDDS KMKE\" readonly>"; // Based on CDR KL
			result += "<br/>South via MEM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN MEM ARG STL SPI CHZHD GOPAC3 KMKE\" readonly>"; // Based on CDR ES
			// result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 10-14-2026
			result += "<!-- Verified with ATCSCC on 10-14-2026 -->";
			result += "<br/>BZ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV IIU J89 MACES VINNE BRAVE EXARR KMKE\" readonly>";
			result += "<br/>ES<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR GAD MEM J71 ENL JOT LEEDN GOPAC3 KMKE\" readonly>";
			result += "<br/>KL<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY Q178 DJB J34 CRL PEGEE MKG SUDDS KMKE\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE FLM MACES VINNE BRAVE EXARR KMKE\" readonly>";
			result += "<br/>WE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN MACES VINNE BRAVE EXARR KMKE\" readonly>";
			break;
		case "MLB": // CLT-MLB // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 ROYCO Q85 LPERD OMN BITHO7 KMLB\" readonly>"; // CDR RP
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ HESPI Q89 PRMUS OMN BITHO7 KMLB\" readonly>";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY SMPRR Q85 LPERD OMN BITHO7 KMLB\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 ROYCO Q85 LPERD OMN BITHO7 KMLB\" readonly>";
			break;

// MLI SKIPPED

/* MOB DISCONTINUED 07-02-2026
		case "MOB": // CLT-MOB // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q56 SJI KMOB\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 NOONN VUZ SJI KMOB\" readonly>"; // CDR JJ
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY SJI KMOB\" readonly>"; // CDR BE
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 HARAY SPA VUZ SJI KMOB\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY SJI KMOB\" readonly>";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET GQO SJI KMOB\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 NOONN VUZ SJI KMOB\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q56 SJI KMOB\" readonly>";
			break;
*/

		case "MSN": // CLT-MSN // Updated 10-13-2025
			result += "<!-- Updated 10-13-2025 P -->";
			result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KCLT JOJJO8 DOOGE Q93 HEVAN OKK OBK KMSN\" readonly>";
			result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM FWA PMM J70 BAE KMSN\" readonly>";
			result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA ENL PIA KMSN\" readonly>";
			result += "<br/><br/>East via CLE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J85 DJB J34 BAE KMSN\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BNA FAM STL BDF KMSN\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 10-13-2025
			result += "<!-- Verified with ATCSCC on 10-13-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM STL EDENS KMSN\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM MACES BVT J89 CADIZ OBK BAE KMSN\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD FLM MACES BVT J89 CADIZ OBK BAE KMSN\" readonly>";
			break;
		case "MSP": // CLT-MSP // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J89 OBK KAMMA KKILR4 KMSP\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ FWA GIJ KAMMA KKILR4 KMSP\" readonly>"; // CDR WE
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J73 OBK KAMMA KKILR4 KMSP\" readonly>"; // CDR BZ
			result += "<br/><br/>West via MCI<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q116 SGF J41 MCI ROKKK NITZR4 KMSP\" readonly>";
			result += "<br/><br/>KASPR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM J24 VHP BVT J89 OBK KAMMA KKILR4 KMSP\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT HMV FLM VHP BVT BAE EAU9 KMSP\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-24-2026
			result += "<!-- Verified with ATCSCC on 03-24-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA J73 OBK KAMMA KKILR4 KMSP\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK LDN TOMAC LEJOY Q178 DJB J34 CRL PMM J70 BAE KAMMA KKILR4 KMSP\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J89 OBK KAMMA KKILR4 KMSP\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ FWA GIJ KAMMA KKILR4 KMSP\" readonly>";
			break;
		case "MSY": // CLT-MSY // Updated 12-13-2026
			result += "<!-- Updated 12-13-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q56 SJI MNSTR2 KMSY\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR JAMMR MERDN TRSSH2 KMSY\" readonly>";
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA CEW J2 SJI MNSTR2 KMSY\" readonly>"; // CDR BE
			result += "<br/><br/>North via BNA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR YOCKY RAMRD MHZ MCB TRSSH2 KMSY\" readonly>"; // CDR WE
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 12-13-2026
			result += "<!-- Verified with ATCSCC on 12-13-2026 -->";
			result += "<br/>BE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA CEW J2 SJI MNSTR2 KMSY\" readonly>";
			result += "<br/>BZ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA IGB MERDN TRSSH2 KMSY\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q56 SJI MNSTR2 KMSY\" readonly>";
			result += "<br/>WE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR YOCKY RAMRD MHZ MCB TRSSH2 KMSY\" readonly>";
			break;
		case "MYR": // CLT-MYR // Updated 11-13-2026
			result += "<!-- Updated 11-13-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM KMYR\" readonly>"; // CDR RP
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT LILLS6 LILLS KMYR\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 11-13-2026
			result += "<!-- Verified with ATCSCC on 11-13-2026 -->";
			result += "<br/>LL<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY BRDWK BRDWK1 KMYR\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM BRDWK BRDWK1 KMYR\" readonly>";
			break;
		case "OKC": // CLT-OKC // Updated 09-30-2025
			result += "<!-- Updated 09-30-2025 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 09-30-2025
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 PLIED DRLER MURAH3 KOKC\" readonly>"; // CDR RP
			result += "<br/><br/>North/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM IIU J78 FAM DRLER MURAH3 KOKC\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK ZEMMA TSDEL3 KOKC\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV J46 TUL GULLI GULLI3 KOKC\" readonly>"; // CDR RP
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 09-30-2025
			result += "<!-- Verified with ATCSCC on 09-30-2025 -->";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN LIT KLUBB DWINE RIFFL3 KOKC\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM BWG RZC OKM DIMPL RIFFL3 KOKC\" readonly>";
			result += "<br/>RP<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA RZC TUL GULLI GULLI3 KOKC\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ VHP SGF MPYRE MURAH3 KOKC\" readonly>";
			break;
		case "OMA": // CLT-OMA // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J45 STL IRK LMN MARWI4 KOMA\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN APE WHETT IOW DSM LANTK2 KOMA\" readonly>"; // CDR WE
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q116 SGF STJ MARWI4 KOMA\" readonly>"; // CDR ES
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 DEBIE RMG J66 MEM J41 OVR KOMA\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q116 SGF STJ KOMA\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM IIU IRK LMN MARWI4 KOMA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA J45 STL IRK LMN MARWI4 KOMA\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN APE WHETT IOW DSM LANTK2 KOMA\" readonly>";
			break;
		case "ONT": // CLT-ONT // Updated 12-12-2026
			result += "<!-- Updated 12-12-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 12-12-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 ARG FSM IRW J78 DRK DAFNY SCBBY2 KONT\" readonly>";
			result += "<br/><b>ZFW Avoid: .. <\/b><input style=\"width:26em\" value=\"J46 TUL AGGIY Q162 GUP J96 DRK DAFNY SCBBY2 KONT\" readonly> ..";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 STL Q176 CIM J96 DRK DAFNY SCBBY2 KONT\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 ABI J66 EWM J4 BXK PHRED SCBBY2 KONT\" readonly>";
			result += "<br/><br/>North via STL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN VHP J80 HLC SKWYR Q90 NAVJO TOADD Q78 MARUE JCKIE2 KONT\" readonly>";
			result += "<br/>South via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q22 GUSTI IAH J86 ELP J50 SSO J4 BXK PHRED SCBBY2 KONT\" readonly>";
			result += "<br/><b>ZTL Avoid:<\/b> <input style=\"width:22em\" value=\"KCLT ICONS8 NOOKS CAE SAV AMG DEFUN J2\" readonly> ..";
			result += "<br/><br/>HNKR 1+2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER CNX J74 SJN J231 NABOB DAFNY SCBBY2 KONT\" readonly>";
			result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J50 SSO J4 BXK PHRED SCBBY2 KONT\" readonly>";
			result += "<br/>PNH 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH J6 DRK DAFNY SCBBY2 KONT\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV J46 TUL FTI J244 ZUN J78 PKE PSP SETER5 KONT\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 12-12-2026
			break;
		case "ORD": // CLT-ORD // Updated 06-08-2026
			result += "<!-- Updated 06-08-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>"; // Based on CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ APE FWA WATSN4 KORD\" readonly>"; // Based on CDR WE
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM FTZ TRTLL6 KORD\" readonly>"; // Based on CDR BZ
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT HVQ HNN APE ROD FWA KORD\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-08-2026
			result += "<!-- Verified with ATCSCC on 06-08-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA FTZ TRTLL6 KORD\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK MOL GEFFS J149 FWA WATSN4 KORD\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN ROD J149 FWA WATSN4 KORD\" readonly>";
			break;
		case "ORF": // CLT-ORF // Updated 03-23-2026
			result += "<!-- Updated 03-23-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 NUTZE KOHLS1 KORF\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 MAULS OUTLA1 KORF\" readonly>"; // CDR WE
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY PANDY RAPZZ Q135 RREGG KOHLS1 KORF\" readonly>"; // CDR KW
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 JOTTA DAN LVL KORF\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-23-2026
			result += "<!-- Verified with ATCSCC on 03-23-2026 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB MAULS OUTLA1 KORF\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY PANDY RAPZZ Q135 RREGG KOHLS1 KORF\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 NUTZE KOHLS1 KORF\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 MAULS OUTLA1 KORF\" readonly>";
			break;
		case "DJT": // CLT-DJT // Updated 11-03-2026
			result += "<!-- Updated 11-03-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 KENLL CPTAN4 KDJT\" readonly>"; // CDR RP
			result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 OGGRE Y289 DULEE CLMNT3 KDJT\" readonly>";
			result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR ZPLEN VUUDU3 KDJT\" readonly>"; // CDR ES
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 HAMLN CAE V37 SAV V437 OMN V3 MLB STOOP4 KDJT\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 11-03-2026
			result += "<!-- Verified with ATCSCC on 11-03-2026 -->";
			result += "<br/>BA<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO MRPIT CAKET Q97 KENLL CPTAN4 KDJT\" readonly>";
			result += "<br/>ES<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR ZPLEN VUUDU3 KDJT\" readonly>";
			result += "<br/>LL<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS RAEFO MRPIT CAKET Q97 KENLL CPTAN4 KDJT\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 KENLL CPTAN4 KDJT\" readonly>";
			break;
		case "PDX": // CLT-PDX // Updated 03-24-2026
			result += "<!-- Updated 03-24-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-24-2026
			result += "<br/><br/>NRP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM MCI KP60C LBF BFF BOY DBS J82 DNJ JELTI JKNOX HHOOD6 KPDX\" readonly>";
			result += "<br/><br/>North/ZDV Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM J24 VHP JOT DBQ MCW J16 PDT JKNOX HHOOD6 KPDX\" readonly>";
			result += "<br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH ALS JNC J15 IMB JOTBA HHOOD6 KPDX\" readonly>";
			result += "<br/><br/>BUM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM SLN HCT BFF DBS J82 DNJ J20 PDT JKNOX HHOOD6 KPDX\" readonly>";
			result += "<br/>GTH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW GTH TCC J76 FTI J58 RSK TCH J15 IMB JOTBA HHOOD6 KPDX\" readonly>";
			result += "<br/>PNH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH ALS JNC J15 IMB JOTBA HHOOD6 KPDX\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 03-24-2026
			break;
		case "PHL": // CLT-PHL // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT DURST1 AUDII BBDOL PAATS4 KPHL\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 TYI Q64 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
			result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY Q71 GEFFS JST BOJID4 KPHL\" readonly>";
			result += "<br/><br/>FL TO NE 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ APE JST BOJID4 KPHL\" readonly>"; // CDR W2
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL RDU J55 ZITTO JAMIE SWL VCN9 KPHL\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV FLM ROD J152 JST BOJID4 KPHL\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD J152 JST BOJID4 KPHL\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY PANDY Q109 DFENC SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII BBDOL PAATS4 KPHL\" readonly>";
			result += "<br/>W1<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 GVE PAATS4 KPHL\" readonly>";
			result += "<br/>W2<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ APE JST BOJID4 KPHL\" readonly>";
			break;
		case "PHX": // CLT-PHX // Updated 05-06-2026
			result += "<!-- Updated 05-06-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 05-06-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL FTI J244 ZUN EAGUL6 KPHX\" readonly>"; // Playbook TUL 1
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 STL Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
			result += "<br/><br/>North via STL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN VHP J80 MCI J24 SLN J102 GUP EAGUL6 KPHX\" readonly>";
			result += "<br/>South via IAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q22 GUSTI Q56 HRV J2 IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>";
			result += "<br/>South/ZTL Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM AMG DEFUN J2 IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>";
			// result += "<br/><br/>ELP: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q22 GUSTI IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>";
			result += "<br/><br/>GTH 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW GTH TXO J72 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
			result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP DRRVR PINNG1 KPHX\" readonly>";
			result += "<br/>PNH 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH J6 ZUN EAGUL6 KPHX\" readonly>";
			// result += "<br/>ROCKIES SOUTH 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN EIC J4 ABI J66 EWM DRRVR PINNG1 KPHX\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV J46 TUL J78 ZUN BUNTR3 KPHX\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 05-06-2026
			result += "<!-- Verified with ATCSCC on 05-06-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY MEI TXK J42 FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK J42 FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE FLM STL Q176 CIM J134 GUP EAGUL6 KPHX\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA MEM TXK FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ STL BUM ICT TOTOE FTI J244 ZUN EAGUL6 KPHX\" readonly>";
			break;
		case "PIT": // CLT-PIT // Updated 11-07-2025
			result += "<!-- Updated 11-07-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS LEJOY DEMME5 KPIT\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII RICCS LEJOY DEMME5 KPIT\" readonly>"; // CDR KL
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 HNN FEWGA7 KPIT\" readonly>"; // CDR BZ
			result += "<br/><br/>West: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV CEMEX Q67 JONEN HNN FEWGA7 KPIT\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 GANTS RDU ROA EKN MGW IHD KPIT\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 11-07-2025
			result += "<!-- Verified with ATCSCC on 11-07-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 HNN FEWGA7 KPIT\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM IIU ROD CTW FEWGA7 KPIT\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII RICCS LEJOY DEMME5 KPIT\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS LEJOY DEMME5 KPIT\" readonly>";
			break;
		case "PNS": // CLT-PNS // Updated 12-11-2026
			result += "<!-- Updated 12-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ PIGON CEW PENSI KPNS\" readonly>"; // Based on CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 NOONN VUZ MGM CEW PENSI KPNS\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA CABLO DEFUN KPNS\" readonly>"; // CDR BE
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 12-11-2026
			result += "<!-- Verified with ATCSCC on 12-11-2026 -->";
			result += "<br/>BE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA CABLO DEFUN KPNS\" readonly>";
			result += "<br/>BZ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA SALMS Q139 MGMRY CEW PENSI KPNS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CEW PENSI KPNS\" readonly>";
			break;

// CLT-PSM skipped

		case "PVD": // CLT-PVD // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 RBV Q430 CREEL HTO JORDN2 KPVD\" readonly>"; // Based on CDR RP
			result += "<br/><b>As of 03-01-2025 FAA pref is JORDN JORDN2 but HTO JORDN2 is fine<\/b>";
			result += "<br/><br/>East/WATRS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM DEDDY Y436 DIZNY WHOOS Y494 HOBOH Y488 DUMPR HTO JORDN2 KPVD\" readonly>";
			result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB AIR Q430 CREEL ORCHA JORDN JORDN2 KPVD\" readonly>"; // CDR JJ
			// result += "<br/><br/><b>Non RNAV:</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 HNN AIR JST PSB ARRKK WIPOR4 KPVD\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB AIR Q430 CREEL ORCHA JORDN JORDN2 KPVD\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY PANDY Q109 DFENC SAWED Q97 ZJAAY ORCHA JORDN JORDN2 KPVD\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 RBV Q430 CREEL ORCHA JORDN JORDN2 KPVD\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ AIR Q430 CREEL ORCHA JORDN JORDN2 KPVD\" readonly>";
			break;
		case "PWM": // CLT-PWM // Updated 03-23-2026
			result += "<!-- Updated 03-23-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND EEGOR SCOGS4 KPWM\" readonly>"; // CDR RP
			// result += "<br/><br/>West/MICAH: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK AML Q221 BIGEO J49 HNK CAM CDOGG4 KPWM\" readonly>";
			result += "<br/><br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY Q71 PSB J49 ALB CAM CDOGG4 KPWM\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-23-2026
			result += "<!-- Verified with ATCSCC on 03-23-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV CEMEX KONGO Q34 RBV Q22 LLUND EEGOR SCOGS4 KPWM\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY RAYVO Q87 GEARS BBOBO Q22 LLUND EEGOR SCOGS4 KPWM\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND EEGOR SCOGS4 KPWM\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD SITTR Q34 RBV Q22 LLUND EEGOR SCOGS4 KPWM\" readonly>";
			break;
		case "RAP": // CLT-RAP // Updated 05-07-2026
			result += "<!-- Updated 05-07-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 05-07-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 STL J151 RAP KRAP\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN BVT DBQ MCW J16 FSD J82 RAP KRAP\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA Q36 RZC BVO Q148 LEWOY BFF J157 RAP KRAP\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 NALEY HVQ IIU J8 STL J151 RAP KRAP\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 05-07-2026
			break;
		case "RDU": // CLT-RDU // Updated 07-20-2025
			result += "<!-- Updated 07-20-2025 MP -->";
			result += "<br/><br/><b>Faa Pref Route (Max FL130):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT LILLS6 LILLS ETBUY DMSTR2 KRDU\" readonly>";
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ROBLS TABER MCDON ALDAN4 KRDU\" readonly>"; // CDR KR
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC CHKLZ BLOGS3 KRDU\" readonly>"; // CDR KW
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL KRDU\" readonly>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 LILLS SDZ KRDU\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 07-20-2025
			result += "<!-- Verified with ATCSCC on 07-20-2025 -->";
			result += "<br/>KR<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ROBLS TABER MCDON ALDAN4 KRDU\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC CHKLZ BLOGS3 KRDU\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS ETBUY DMSTR2 KRDU\" readonly>";
			break;
		case "RIC": // CLT-RIC // Updated 02-18-2026
			result += "<!-- Updated 02-18-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BATTA1 RDU NEAVL DUCXS5 KRIC\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT LILLS6 LILLS V296 FAY V157 TYI DUFFI NEAVL DUCXS5 KRIC\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD PSK MOL SPIDR5 KRIC\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 MERIL RDU LVL KRIC\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 02-18-2026
			result += "<!-- Verified with ATCSCC on 02-18-2026 -->";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE ECB HVQ J24 MOL SPIDR5 KRIC\" readonly>";
			result += "<br/>KW<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KWEEN8 UNJAM TASTY VANNC FLO NEAVL DUCXS5 KRIC\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NEAVL DUCXS5 KRIC\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J24 MOL SPIDR5 KRIC\" readonly>";
			break;
		case "ROC": // CLT-ROC // Updated 07-07-2025
			result += "<!-- Updated 07-07-2025 -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS KROC\" readonly>";
			result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ GEFFS KROC\" readonly>";
			result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK BRV AML Q227 STUBN GIBBE KROC\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 NALEY PSK MGW JHW KROC\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 07-07-2025
			result += "<!-- Verified with ATCSCC on 07-07-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 HNN GEFFS KROC\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK BRV AML Q227 STUBN GIBBE KROC\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS KROC\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ GEFFS KROC\" readonly>";
			break;
		case "RSW": // CLT-RSW // Updated 10-10-2026
			result += "<!-- Updated 10-10-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS RIELE Q103 CYNTA SHFTY6 KRSW\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 DEBRL CRMIN SHFTY SHFTY6 KRSW\" readonly>";
			result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS AMG PLYER TYNEE4 KRSW\" readonly>";
			result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 OGGRE AR17 HIBAC SHFTY6 KRSW\" readonly>";
			result += "<br/>West via ATL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ BULZI PLYER TYNEE4 KRSW\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY CHS JROSS Q409 PUPYY Q103 CYNTA SHFTY6 KRSW\" readonly>"; // CDR LL
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 10-10-2026
			result += "<!-- Verified with ATCSCC on 10-10-2026 -->";
			result += "<br/>BA<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS JROSS Q409 PUPYY Q103 CYNTA SHFTY6 KRSW\" readonly>";
			result += "<br/>ES<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR HONID BULZI NICKI PLYER TYNEE4 KRSW\" readonly>";
			result += "<br/>LL<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY CHS JROSS Q409 PUPYY Q103 CYNTA SHFTY6 KRSW\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS GRONK Q103 CYNTA SHFTY6 KRSW\" readonly>";
			break;
		case "SAN": // CLT-SAN // Updated 07-07-2025
			result += "<!-- Updated 07-07-2025 -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-07-2025
			result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KCLT BOBZY8 BNA J46 TUL AGGIY Q162 GUP J96 PKE LUCKI1 KSAN\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA SGF ICT J28 GCK J110 RSK J64 TBC PLNDL Q86 TTRUE LUCKI1 KSAN\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 ABI J66 EWM J4 SSO J50 GBN J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/><br/>North via STL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 STL Q176 CIM J96 PKE LUCKI1 KSAN\" readonly>";
			result += "<br/>South via LSU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM AMG CABLO DEFUN J2 LSU ROKIT CLL Q4 ELP Q166 HOGGZ LUCKI1 KSAN\" readonly>";
			// result += "<br/><b>For ZHU avoidance use ...AEX J50 LFK JCT J86 ELP...<\/b>";
			result += "<br/><br/>ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR JCT J86 ELP J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/>GTH 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW GTH CNX J74 SJN J18 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/>HNKR 1+2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER CNX J74 PKE LUCKI1 KSAN\" readonly>";
			result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/>PNH 1+2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH J78 PKE LUCKI1 KSAN\" readonly>";
			result += "<br/>ROCKIES SOUTH 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC EIC FUZ J66 EWM J4 SSO J50 GBN J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BNA MEM J66 LIT J6 DRK J78 PKE BARET5 KSAN\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 07-07-2025
			result += "<!-- Verified with ATCSCC on 07-07-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY MEI AEX J50 ACT INK ELP J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA WAKOL Q34 TXK ACT INK J50 ELP J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM BWG HITMN Q34 TXK ACT INK J50 ELP J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR JAMMR MERDN AEX J50 ACT INK ELP J2 HOGGZ LUCKI1 KSAN\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ FAM J98 SGF PER MMB FTI HOGGZ LUCKI1 KSAN\" readonly>";
			break;
		case "SAT": // CLT-SAT // Updated 07-26-2025
			result += "<!-- Updated 07-26-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR JAMMR MERDN AEX CAAGE QERVO3 KSAT\" readonly>";
			result += "<br/><br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM ALLMA CEW J2 LCH CAAGE QERVO3 KSAT\" readonly>";
			result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA ARG TXK LLEAD QERVO3 KSAT\" readonly>";
			result += "<br/><b>If wx over TXK: .. BNA ARG LIT J101 LFK CAAGE QERVO3 KSAT<\/b>";
			result += "<br/><br/>North via TUL: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL J25 CWK MARCS2 KSAT\" readonly>";
			result += "<br/><b>NW Arrival: .. TUL J78 IRW ABI WEELS TRVLL DNKIN2 KSAT<\/b>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT SPA CHOPZ MGMRY CATLN SJI LSU LCH IAH IDU KSAT\" readonly>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 DEBIE CHOPZ MGMRY CATLN SJI LSU LCH IAH IDU MARCS2 KSAT\" readonly>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA MEM TXK ACT MARCS2 KSAT\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 05-01-2025
			result += "<!-- Verified with ATCSCC on 05-01-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MEI AEX CAAGE QERVO3 KSAT\" readonly>";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA MEM TXK LLEAD QERVO3 KSAT\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM BWG BNA MEM TXK LLEAD QERVO3 KSAT\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR JAMMR MERDN AEX CAAGE QERVO3 KSAT\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ BWG BNA MEM TXK LLEAD QERVO3 KSAT\" readonly>";
			break;
		case "SAV": // CLT-SAV // Updated 09-30-2025
			result += "<!-- Updated 09-30-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL220):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS CAE GRONK PLZZZ KSAV\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS LGRHD SOOOP KSAV\" readonly>"; // CDR BA
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR NOKIE DBN LOTTS KSAV\" readonly>"; // CDR ES
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 TREAL PLZZZ KSAV\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 09-30-2025
			result += "<!-- Verified with ATCSCC on 09-30-2025 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS LGRHD SOOOP KSAV\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR NOKIE DBN LOTTS KSAV\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS KSAV\" readonly>";
			break;
		case "SDF": // CLT-SDF // Updated 03-06-2026
			result += "<!-- Updated 03-06-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM LAFOX LEDDL1 KSDF\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD ZIEBR YOCKY LEDDL1 KSDF\" readonly>";
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET GLAZR LEDDL1 KSDF\" readonly>"; // CDR BZ
			result += "<br/><br/>North via HNN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN SHIRT DLAMP8 KSDF\" readonly>";
			result += "<br/>South via VUZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN BUMPY MBELL5 KSDF\" readonly>"; // CDR ES
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV KSDF\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 02-18-2026
			result += "<!-- Verified with ATCSCC on 02-18-2026 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET GLAZR LEDDL1 KSDF\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN BUMPY MBELL5 KSDF\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK MOL J24 HVQ Q68 YOCKY LEDDL1 KSDF\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM LAFOX LEDDL1 KSDF\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ YOCKY LEDDL1 KSDF\" readonly>";
			break;
		case "SEA": // CLT-SEA // Updated 03-21-2026
			result += "<!-- Updated 03-21-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 03-21-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN JOT DBQ MCW J16 DPR J204 GTF J36 MLP GLASR3 KSEA\" readonly>"; // Based on CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J85 DJB J34 DLL HUFFR Q146 KIXCO Q142 MLP GLASR3 KSEA\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 ARG RZC PER GCK FQF J20 PDT CHINS5 KSEA\" readonly>";
			result += "<br/><br/>South via MGM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK ADM PNH ALS JNC J15 BOI PDT CHINS5 KSEA\" readonly>";
			result += "<br/><br/>BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J85 DJB J34 DLL HUFFR Q146 KIXCO Q142 MLP GLASR3 KSEA\" readonly>";
			result += "<br/>FAM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM SLN HCT BFF DBS J82 DNJ J20 PDT CHINS5 KSEA\" readonly>"; // CDR BZ
			result += "<br/>GRR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ KLYNE VIO OSH HUFFR Q146 KIXCO Q142 MLP GLASR3 KSEA\" readonly>";
			result += "<br/>GTH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW GTH TCC J76 FTI J58 RSK TCH J15 BOI PDT CHINS5 KSEA\" readonly>";
			result += "<br/><br/>Rockies South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J45 ABR DIK MLP GLASR3 KSEA\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV J46 BNA J45 STL LMN ONL J151 BIL J136 MLP GLASR3 KSEA\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-21-2026
			result += "<!-- Verified with ATCSCC on 03-21-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY FAM STJ LNK ANW RAP BIL J136 MLP GLASR3 KSEA\" readonly>";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM SLN HCT BFF DBS J82 DNJ J20 PDT CHINS5 KSEA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 HEVAN VHP JOT DBQ MCW J16 DPR J204 GTF J36 MLP GLASR3 KSEA\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ VHP JOT DBQ MCW J16 DPR J204 GTF J36 MLP GLASR3 KSEA\" readonly>";
			break;
		case "SFO": // CLT-SFO // Updated 01-26-2026
			result += "<!-- Updated 01-26-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-26-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA SGF ICT J28 MLF J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE IIU J8 STL J24 MCI J80 OAL DYAMD DYAMD5 KSFO\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 ARG FSM IRW J6 AVE SERFR SERFR4 KSFO\" readonly>";
			result += "<br/><br/>North via DSM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN RBS MZV JORDY Q92 CHUWY CYS J148 OAL INYOE DYAMD5 KSFO\" readonly>";
			result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 ABI J66 EWM Q2 HEDVI BLH J65 PMD AVE MAKRS SERFR SERFR4 KSFO\" readonly>";
			result += "<br/><br/>BAE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ FWA GIJ BAE J70 GEP DKOTA Q138 JENSA LEGGS BDEGA4 KSFO\" readonly>";
			result += "<br/>PNH 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH RSK J58 OAL INYOE DYAMD5 KSFO\" readonly>";
			result += "<br/>TUL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL MMB CIM RSK J58 OAL DYAMD DYAMD5 KSFO\" readonly>"; // CDR RP
			result += "<br/>TXK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK SPS J72 TXO J74 SJN DRK J6 AVE SERFR SERFR4 KSFO\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-26-2026
			result += "<!-- Verified with ATCSCC on 01-26-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY SQS LIT RZC J182 GLD J80 OAL DYAMD DYAMD5 KSFO\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK HNKER TCC J76 FTI J58 OAL DYAMD DYAMD5 KSFO\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM RYANS MCI J80 OAL DYAMD DYAMD5 KSFO\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL MMB CIM RSK J58 OAL DYAMD DYAMD5 KSFO\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ FAM J98 SGF ICT J28 MLF J80 OAL DYAMD DYAMD5 KSFO\" readonly>";
			break;

// CLT-SGF skipped
// CLT-SHV skipped

		case "SLC": // CLT-SLC // Updated 10-30-2026
			result += "<!-- Updated 03-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM SLN HLC J80 FQF J116 EKR RACER JAZZZ1 KSLC\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM J24 VHP RBS DSM KUTCH BFF J94 OCS CARTR2 KSLC\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 ARG RZC VEGUC Q128 FLOOD HBU JNC J12 HELPR JAZZZ1 KSLC\" readonly>";
			result += "<br/><br/>South via TXK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK ADM PNH ALS JNC J12 HELPR JAZZZ1 KSLC\" readonly>";
			result += "<br/>South via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q22 GUSTI IAH J86 INW CORKR J11 BCE QWENN7 KSLC\" readonly>";
			//result += "<br/><br/>ELP: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR MGMRY CATLN Q56 PEKON J86 ELP J86 BAVPE CORKR J11 BCE QWENN7 KSLC\" readonly>";
			result += "<br/><br/>GTH 1/2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW GTH TCC ALS JNC J12 HELPR JAZZZ1 KSLC\" readonly>";
			result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE FST CNM CME CNX JNC HELPR JAZZZ1 KSLC\" readonly>";
			result += "<br/>ROCKIES SOUTH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK GTH TCC J76 FTI RSK JNC J12 HELPR JAZZZ1 KSLC\" readonly>";
			result += "<br/>TUL 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL GCK HGO EKR RACER JAZZZ1 KSLC\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 10-30-2026
			result += "<!-- Verified with ATCSCC on 10-30-2026 -->";
			result += "<br/>BE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY MEI ICT J182 GLD J80 FQF J116 EKR RACER JAZZZ1 KSLC\" readonly>";
			result += "<br/>JJ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM RAMRD FAM J112 BUM SLN HLC J80 FQF J116 EKR RACER JAZZZ1 KSLC\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM SLN HLC J80 FQF J116 EKR RACER JAZZZ1 KSLC\" readonly>";
			result += "<br/>WE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ FAM J112 BUM SLN HLC J80 FQF J116 EKR RACER JAZZZ1 KSLC\" readonly>";
			break;
		case "SMF": // CLT-SMF // Updated 07-18-2025
			result += "<!-- Updated 07-18-2025 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 07-18-2025
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA SGF ICT J28 MLF CRASY SLMMR5 KSMF\" readonly>";
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD FLM J24 VHP BVT BDF IOW DSM OBH BFF J94 LLC ANAHO SLMMR5 KSMF\" readonly>"; // CDR WE
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH J78 ABQ J72 PGS J86 BTY DONNR SLMMR5 KSMF\" readonly>";
			result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 FUZ J4 RUSTT BOILE J50 LANDO J65 EHF NURAY SUUTR4 KSMF\" readonly>";
			result += "<br/><br/>PNH 1: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH RSK J58 MLF CRASY SLMMR5 KSMF\" readonly>";
			result += "<br/>ROCKIES SOUTH: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK GTH TCC J76 FTI J58 MLF CRASY SLMMR5 KSMF\" readonly>";
			result += "<br/>TUL 1: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL TOTOE ALS DVC MLF CRASY SLMMR5 KSMF\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 07-18-2025
			result += "<!-- Verified with ATCSCC on 07-18-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA FAM J112 BUM SLN JNC TREMO CRASY SLMMR5 KSMF\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH RSK J58 MLF CRASY SLMMR5 KSMF\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM J24 VHP BVT BDF IOW DSM OBH BFF J94 LLC ANAHO SLMMR5 KSMF\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD FLM J24 VHP BVT BDF IOW DSM OBH BFF J94 LLC ANAHO SLMMR5 KSMF\" readonly>";
			break;
		case "SNA": // CLT-SNA // Updated 01-26-2026
			result += "<!-- Updated 01-26-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 01-26-2026
			result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL AGGIY Q162 GUP J96 DRK HIMDU DSNEE6 KSNA\" readonly>";
			result += "<br/><b>ZKC Avoid: .. J46 ARG FSM IRW J78 DRK HIMDU DSNEE6 KSNA<\/b>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J8 STL Q176 CIM J96 DRK HIMDU DSNEE6 KSNA\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 ABI J66 EWM J4 BXK J212 CULTS EMLLD DSNEE6 KSNA\" readonly>";
			result += "<br/><br/>North via STL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN VHP J80 MCI J24 SLN J102 ALS J44 RSK J64 TBC J236 EED DSNEE6 KSNA\" readonly>";
			result += "<br/>South via IAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY CATLN Q22 GUSTI IAH J86 ELP J50 SSO J4 BXK J212 CULTS EMLLD DSNEE6 KSNA\" readonly>";
			result += "<br/><b>ZTL Avoid: KCLT ICONS8 NOOKS CAE SAV AMG DEFUN J2 IAH ..<\/b>";
			result += "<br/><br/>HNKR 1+2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER CNX J74 SJN J231 NABOB HIMDU DSNEE6 KSNA\" readonly>";
			result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J50 SSO J4 BXK J212 CULTS EMLLD DSNEE6 KSNA\" readonly>";
			result += "<br/>PNH 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 PNH J6 DRK HIMDU DSNEE6 KSNA\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BNA MEM J66 LIT J6 DRK J96 PSP KAYOH8 KSNA\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 01-26-2026
			break;
		case "SRQ": // CLT-SRQ // Updated 03-11-2026
			result += "<!-- Updated 03-11-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS RIELE Q103 PUPYY KYYUU LUBBR4 KSRQ\" readonly>"; // CDR RP
			result += "<br/><b>If ZJX is capping/tunnelling route around Fort Stewart SUA:<\/b>";
			result += "<br/>ZJX Capping: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEUFL KYYUU LUBBR4 KSRQ\" readonly>";
			result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 OGGRE Y289 BAHAA HIBAC AR15 ORL LUBBR LUBBR4 KSRQ\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR HONID BANGZ2 KSRQ\" readonly>"; // CDR ES
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-11-2026
			result += "<!-- Verified with ATCSCC on 03-11-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS JROSS Q409 PUPYY KYYUU LUBBR4 KSRQ\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR HONID BANGZ2 KSRQ\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ICONS8 NOOKS RIELE Q103 PUPYY KYYUU LUBBR4 KSRQ\" readonly>";
			break;
		case "STL": // CLT-STL // Updated 12-24-2026
			result += "<!-- Updated 12-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA BOOSH3 KSTL\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE IIU PXV BOOSH3 KSTL\" readonly>"; // CDR JJ
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ VUZ J41 MEM BOOSH3 KSTL\" readonly>"; // Based on CDR ES
			result += "<br/><br/>North via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ VHP AARCH2 KSTL\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT NALEY FLM VHP KSTL\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 12-24-2026
			result += "<!-- Verified with ATCSCC on 12-24-2026 -->";
			result += "<br/>BE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DBN MGMRY MEM BOOSH3 KSTL\" readonly>";
			result += "<br/>ES<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR GAD MEM BOOSH3 KSTL\" readonly>";
			result += "<br/>JJ<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE IIU PXV BOOSH3 KSTL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA BOOSH3 KSTL\" readonly>";
			result += "<br/>WE<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN EMPTY J80 VHP AARCH2 KSTL\" readonly>";
			break;
		case "SYR": // CLT-SYR // Updated 09-30-2025
			result += "<!-- Updated 09-30-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS JST NABOR KSYR\" readonly>";
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK AML J220 MICAH KSYR\" readonly>"; // Based on CDR KL
			result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD Q39 ASERY Q71 PSB J59 SYR KSYR\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 09-30-2025
			result += "<!-- Verified with ATCSCC on 09-30-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV ATUME Q71 GEFFS JST ELZ NABOR KSYR\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK BRV AML Q227 STENT CFB T335 CORTA KSYR\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS JST NABOR KSYR\" readonly>";
			break;
		case "TLH": // CLT-TLH // Updated 03-21-2026
			result += "<!-- Updated 03-21-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA SZW KTLH\" readonly>"; // CDR RP
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY CHS JROSS Q409 PUPYY KTLH\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 03-21-2026
			result += "<!-- Verified with ATCSCC on 03-21-2026 -->";
			result += "<br/>LL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT LILLS6 LILLS FAY CHS JROSS Q409 PUPYY KTLH\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC ALLMA SZW KTLH\" readonly>";
			break;
		case "TPA": // CLT-TPA // Updated 01-29-2026
			result += "<!-- Updated 01-29-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC TEUFL BAAMF DADES2 KTPA\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 ROYCO Q85 LPERD NICCK DADES2 KTPA\" readonly>";
			result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR HONID MAATY6 KTPA\" readonly>"; // CDR ES
			result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 OGGRE AR17 HIBAC DADES2 KTPA\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 HAMLN CAE AMG TAY LAL BRDGE BRDGE9 KTPA\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-29-2026
			result += "<!-- Verified with ATCSCC on 01-29-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS JROSS Q409 PUPYY BAAMF DADES2 KTPA\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR HONID MAATY6 KTPA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 JENDO MAVRC TEUFL BAAMF DADES2 KTPA\" readonly>";
			break;
		case "TUL": // CLT-TUL // Updated 09-17-2025
			result += "<!-- Updated 09-17-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA RZC TUL KTUL\" readonly>"; // CDR RP
			result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VUZ J14 LIT FSM TUL KTUL\" readonly>";
			result += "<br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J78 FAM J98 SGF VINTA3 KTUL\" readonly>";
			result += "<br/><b>Based on CDR JJ (Coord Rqd), see CDR list below<\/b>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY VXV J46 ARG RZC KTUL\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 04-19-2025
			result += "<!-- Verified with ATCSCC on 04-19-2025 -->";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR GAD MEM RZC TUL KTUL\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM IIU EOS VINTA VINTA3 KTUL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA RZC TUL KTUL\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ FAM EOS KTUL\" readonly>";
			break;
		case "TYS": // CLT-TYS // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV KTYS\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 RDU LYH HVQ Q68 YOCKY VXV KTYS\" readonly>";
			result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT NOKIE THRSR JILIS VXV KTYS\" readonly>"; // CDR BE
			// result += "<br/><br/><b>Non RNAV</b>";
			// result += "<br/><input style=\"width:75%\" value=\"KCLT CLT6 PITTY SOT VXV KTYS\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-24-2026
			result += "<!-- Verified with ATCSCC on 06-24-2026 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT NOKIE THRSR JILIS VXV KTYS\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO SLEPP VXV KTYS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV KTYS\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ Q68 YOCKY VXV KTYS\" readonly>";
			break;
		case "VPS": // CLT-VPS // Updated 02-18-2026
			result += "<!-- Updated 02-18-2026 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DARED CORKY KVPS\" readonly>"; // CDR RP
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ MGM CORKY KVPS\" readonly>";
			result += "<br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS FISHO Q75 TEEEM ALLMA CORKY KVPS\" readonly>";
			result += "<br/><br/><b>Non RNAV</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KER6 DEBIE BYRDS DNICE HUZER BAIZE DEFUN KVPS\" readonly>";
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 02-18-2026
			result += "<!-- Verified with ATCSCC on 02-18-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 BATTA ROZBO CHS JROSS Q409 ISUZO ALLMA CABLO KVPS\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR RSVLT DARED CORKY KVPS\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT DARED CORKY KVPS\" readonly>";
			break;
		case "XNA": // CLT-XNA // Updated 08-22-2025
			result += "<!-- Updated 08-22-2025 MP -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT BOBZY8 BNA Q36 RZC KXNA\" readonly>"; // CDR RP
			result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN LOBBS J41 MEM RZC KXNA\" readonly>";
			result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 CUBIM Q50 IIU J78 FAM J98 SGF KXNA\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 08-22-2025
			result += "<!-- Verified with ATCSCC on 08-22-2025 -->";
			result += "<br/>BE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BEAVY9 GANDT NOKIE MGMRY MEI SQS LIT KXNA\" readonly>";
			result += "<br/>ES<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR GAD MEM RZC KXNA\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE IIU FAM KXNA\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BNA RZC KXNA\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J8 IIU FAM KXNA\" readonly>";
			break;			
/* TODO - FOS ROUTES: KCLT - KXNA
KCLT BOBZY8 BNA Q36 RZC KXNA
KCLT BOBZY8 BNA J45 PLESS J78 FAM J98 SGF KXNA
KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN LOBBS J41 MEM RZC KXNA
KCLT JOJJO8 CUBIM Q50 IIU J78 FAM J98 SGF KXNA
KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN XESSS LIT RZC KXNA
KCLT BEAVY9 GANDT NOKIE MGMRY MEI SQS LIT KXNA
KCLT ESTRR8 IPTAY CHOPZ THRSR GAD MEM RZC KXNA
KCLT JOJJO8 JOJJO DOOGE IIU FAM KXNA
KCLT BOBZY8 BNA RZC KXNA
KCLT WEAZL8 CLAWD HVQ J8 IIU FAM KXNA
*/
			
		case "YUL": // CLT-YUL // Updated 01-23-2026
			result += "<!-- Updated 01-23-2026 P -->";
			result += "<br/><br/><b>Canada Mandatory Routes:</b>";
			result += "<br/> .. ART IMPAC4 CYUL";
			result += "<br/> .. PBERG CARTR5 CYUL";
			result += "<br/> .. MIGLO HABBS7 CYUL";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS PSB SYR ART IMPAC4 CYUL\" readonly>"; // CDR RP
			result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND BIZEX Q133 PBERG CARTR5 CYUL\" readonly>";
			result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J85 DJB DERLO Q951 SANIN MIGLO HABBS7 CYUL\" readonly>";
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-23-2026
			result += "<!-- Verified with ATCSCC on 01-23-2026 -->";
			result += "<br/>BA<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BATTA1 RDU NOWAE Q87 GEARS BBOBO Q22 LLUND BIZEX Q133 PBERG CARTR5 CYUL\" readonly>";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 HNN EWC JHW ART IMPAC4 CYUL\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD JHW ART IMPAC4 CYUL\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS PSB SYR ART IMPAC4 CYUL\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HNN AIR JHW ART IMPAC4 CYUL\" readonly>";
			break;
		case "YVR": // CLT-YVR // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-24-2026
			result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE FLM VHP CID FSD J16 DPR J204 MLS LEWIT Q140 GETNG EGRET GRIZZ1 CYVR\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J85 DJB J34 DLL HUFFR Q146 KIXCO LEWIT Q140 GETNG EGRET GRIZZ1 CYVR\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA J46 TUL DUUZE Q150 GANNE DBS J82 DNJ PDT J20 YKM ELN EGRET GRIZZ1 CYVR\" readonly>";
			result += "<br/><br/>South via MGM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ESTRR8 IPTAY CHOPZ THRSR VLKNN Q30 IZAAC TXK ADM PNH ALS JNC J15 BOI PDT J20 YKM ELN EGRET GRIZZ1 CYVR\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 06-24-2026
			break;
		case "YYC": // CLT-YYC // Updated 06-24-2026
			result += "<!-- Updated 06-24-2026 P -->";
			// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-24-2026
			result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"KCLT JOJJO8 DOOGE Q93 HEVAN BVT DBQ RWF J90 ABR J70 DIK GGW BEVEL VESDO EBGAL7 YYC\" readonly>";
			result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ J85 DJB J34 RWF J90 ABR J70 DIK GGW BEVEL VESDO EBGAL7 YYC\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT BOBZY8 BNA SGF HLC CYS BOY BZN COUTS EBGAL EBGAL7 CYYC\" readonly>";
			// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 06-24-2026
			break;
		case "YYZ": // CLT-YYZ // Updated 06-14-2025
			result += "<!-- Updated 06-14-2025 P -->";
			result += "<br/><br/><b>Faa Pref Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS OXMAN LINNG3 CYYZ\" readonly>"; // CDR RP
			result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD SVM QWERI NUBER6 CYYZ\" readonly>"; // CDR JJ
			result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK AML Q221 DLMAR WOZEE LINNG3 CYYZ\" readonly>"; // CDR KL
			// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
			result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 06-14-2025
			result += "<!-- Verified with ATCSCC on 06-14-2025 -->";
			result += "<br/>BZ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT BOBZY8 BOBZY BRAYN REWET VXV TONIO Q67 HNN QWERI NUBER6 CYYZ\" readonly>";
			result += "<br/>JJ<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT JOJJO8 JOJJO DOOGE Q93 OCASE ROD SVM QWERI NUBER6 CYYZ\" readonly>";
			result += "<br/>KL<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT DURST1 AUDII FAK AML Q221 DLMAR WOZEE LINNG3 CYYZ\" readonly>";
			result += "<br/>RP<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT KRITR9 FILDS ILLSA Q69 RICCS OXMAN LINNG3 CYYZ\" readonly>";
			result += "<br/>WE<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KCLT WEAZL8 CLAWD HVQ QWERI NUBER6 CYYZ\" readonly>";
			break;

		/* Latin Arvls */
		case "AUA": // CLT-AUA // Updated 01-02-2027
			result += "<!-- Updated 01-02-2027 P -->";
			result += "<br/><br/><b>Standard Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 JAINS L451 IORIO L450 SEKAR UL450 BEROX TNCA\" readonly>";
			break;
		case "POP": // CLT-POP // Updated 08-22-2026
			result += "<!-- Updated 08-22-2026 P -->";
			result += "<br/><br/><b>Standard Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 JAINS L451 IORIO SEKAR A554 PTA MDPP\" readonly>";
			result += "<br/><br/>South/Y306<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 PRMUS Q89 MANLE Y185 VENDS Y306 CHASO OREDE BR1L GTK A554 PTA MDPP\" readonly>";
			result += "<br/><br/>South/MA5<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT NOOKS WURFL Q83 JEVED Q97 TOVAR Y297 URSUS UP406 BILSI UL795 LORBA UCJ UM348 OTOSI UL218 PAP UA890 ETBOD UW43 BEPAL MDPP\" readonly>";
			break;
		case "PLS": // CLT-PLS // Updated 08-22-2026
			result += "<!-- Updated 08-22-2026 P -->";
			result += "<br/><br/><b>Standard Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT PITRW Y436 DIZNY Y307 NUCAR L463 BTLER MBPV\" readonly>";
			result += "<br/><br/>North/JAINS<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 JAINS L451 LETON L450 FOLLE G504 RATTL MBPV\" readonly>";
			result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 PRMUS Q89 MANLE Y185 VENDS Y304 RUTOC RNDLY L463 BTLER MBPV\" readonly>";
			break;
		case "SXM": // CLT-SXM // Updated 08-23-2026
			result += "<!-- Updated 08-23-2026 P -->";
			result += "<br/><br/><b>Standard Route:</b>";
			result += "<br/><input style=\"width:75%\" value=\"KCLT KWEEN8 PITRW Y436 JAINS L451 LETON IORIO FIPEK Y355 SLUGO TNCM\" readonly>";
			result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 PRMUS Q89 MANLE Y185 RENAH Y355 SLUGO TNCM\" readonly>";
			result += "<br/><br/>South/MA5<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLT ICONS8 NOOKS WURFL Q83 JEVED Q97 PRMUS Q89 WAKUP PBI URSUS UP406 BILSI UL795 LORBA UCJ UM348 OTOSI UL218 PAP UL577 ANTEX B520 BQN RTE4 COY L204 GOUDA TNCM\" readonly>";
			break;
	}
	return result;
}
