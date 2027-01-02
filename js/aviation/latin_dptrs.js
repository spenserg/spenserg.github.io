latin_departures = function (arvl = "XXX", dptr = "XXX", tail = null, ac_type = null, result = "") {
    dptr = ((dptr.length == 4) ? convert_iata(dptr) : dptr);
	arvl = ((arvl.length == 4) ? convert_iata(arvl) : arvl);

	switch(dptr) {

		case "ANU": // Antigua/V C BIRD INTL
			switch (arvl) {
				case "CLT": // ANU-CLT // Updated 11-28-2026
					result += "<!-- Updated 11-28-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"ANU ELOPO Y318 DONQU LETON L451 JAINS Y436 PITRW KCLT\" readonly>";
					result += "<br/><br/>North/L455<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TAPA ELOPO B520 PJM SLUGO Y355 PLING M423 LENNT L455 DUNIG L375 JAINS Y436 PITRW STOCR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TAPA ANU ELOPO Y318 DONQU Y185 MANLE Q89 SHRKS Q77 WIGVO PONZE BANKR8 KCLT\" readonly>";
					break;
				case "MIA": // ANU-MIA // Updated 11-28-2026
					result += "<!-- Updated 11-28-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TAPA ANU UG633 GABAR Y280 ACONY Y308 MADIZ VIICE2 KMIA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TAPA ANU B520 ELOPO Y355 RENAH DAAST FIROL BNFSH3 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TAPA ANU UG633 GABAR G633 TUUNA AQABA KATOK UM348 ALBBE M348 MEDKO UM348 OTOSI UL218 MIROM UZ539 ZEUSS VIICE2 KMIA\" readonly>";
					break;
				case "JFK": // ANU-JFK // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TAPA ANU ELOPO B520 PJM L329 KEEKA L459 SAVIK Y486 MOUGH Y495 CAMRN KJFK\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TAPA ANU ELOPO Y318 DONQU Y356 CERDA Y439 SLUKA L452 OXANA AR8 ECG ORF SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>West/162NM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TAPA ANU ELOPO Y318 DONQU Y185 RENAH Y355 NUCAR PELCN Y309 FLRDA SAGGY CHIEZ Q161 KALDA Q108 SIE CAMRN5 KJFK\" readonly>";
					break;
			}
		break; // End of ANU

		case "AUA": // ARUBA/Oranjestad/REINA BEATRIX INTL
			switch (arvl) {
				case "CLT": // AUA-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "DFW": // AUA-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "LGA": // AUA-LGA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA":  // AUA-MIA // Updated 08-16-2026
					result += "<!-- Updated 08-16-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TNCA KISAS UL468 PIGBI UA315 SAVAR JOSES Y586 MADIZ VIICE2 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TNCA DUSAN UL450 KEBAL SGO UW39 MALVN Y261 MADIZ VIICE2 KMIA\" readonly>";
					result += "<br/>West over Cuba<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TNCA DIBOK UL795 ALTIB UM779 ZEUSS VIICE2 KMIA\" readonly>";
					break;
				case "ORD": // AUA-ORD // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "PHL": // AUA-PHL // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of AUA

		case "BAQ": // Barranquilla/ERNESTO CORTISSOZ
			switch (arvl) {
				case "MIA": // BAQ-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of BAQ

		case "BDA": // Bermuda/L F WADE INTL
			switch (arvl) {
				case "CLT": // BDA-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "JFK": // BDA-JFK // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // BDA-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "PHL": // BDA-PHL // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of BDA

		case "BGI": // Bridgetown/GRANTLEY ADAMS INTL
			switch (arvl) {
				case "CLT": // BGI-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "JFK": // BGI-JFK // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // BGI-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "PHL": // BGI-PHL // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of BGI

		case "BJX": // Del Bajio/DE GUANAJUATO INTL
			switch (arvl) {
				case "DFW": // BJX-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of BJX

		case "BOG": // Bogota/EL DORADO INTL
			switch (arvl) {
				case "DFW": // BOG-DFW // Updated 08-16-2026
					result += "<!-- Updated 08-16-2026 P -->";
					result += "<br/><br/><input style=\"width:75%\" value=\"SKBO TOBKI4R VASIL UL423 PULOX SIGUN UM549 TBG UN420 SPP UM205 SIGMA UA766 KEHLI A766 SBI CRIED BEREE3 KDFW\" readonly>";
					break;
				case "MIA": // BOG-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of BOG

		case "BON": // Kralendijk/FLAMINGO INTL
			switch (arvl) {
				case "MIA": // BON-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of BON

// BSB skipped
// BVB skipped

		case "BZE": // Belize City/PHILIP S W GOLDSON INTL
			switch (arvl) {
				case "CLT": // BZE-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "DFW": // BZE-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // BZE-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of BZE

// CCP skipped
// CGR skipped
// CIX skipped

		case "CLO": // Cali/ALFONSO BONILLA ARAGON INTL
			switch (arvl) {
				case "MIA": // CLO-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of CLO

		case "CMW": // Camaguey/IGNACIO AGRAMONTE INTL
			switch (arvl) {
				case "MIA": // CMG-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of CMW

// CNF skipped
// COR skipped

		case "CTG": // Cartagena/RAFAEL NUNEZ
			switch (arvl) {
				case "MIA": // CTG-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of CTG

		case "CUN": // Cancun/CANCUN INTL
			switch (arvl) {
				case "AUS": // CUN-AUS // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "BNA": // CUN-BNA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "BOS": // CUN-BOS // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "CLT": // CUN-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "CMH": // CUN-CMH // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "CVG": // CUN-CVG // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "DFW": // CUN-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "IND": // CUN-IND // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "JFK": // CUN-JFK // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "LAX": // CUN-LAX // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MCI": // CUN-MCI // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // CUN-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "OKC": // CUN-OKC // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "ORD": // CUN-ORD // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "PHL": // CUN-PHL // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "PHX": // CUN-PHX // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "PIT": // CUN-PIT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "RDU": // CUN-RDU // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "STL": // CUN-STL // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of CUN

		case "CUR": // Willemstad/HATO INTL
			switch (arvl) {
				case "CLT": // CUR-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // CUR-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "ORD": // CUR-ORD // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of CUR

		case "CUU": // Chihuahua/GEN DIV P A ROBERTO FIERRO VIL
			switch (arvl) {
				case "DFW": // CUU-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TNCC DIBOK UL795 ALTIB UM779 ZEUSS VIICE2 KMIA\" readonly>";
					break;
			}
		break; // End of CUU

// CWB skipped
			
		case "CZM": // Cozumel/COZUMEL INTL
			switch (arvl) {
				case "CLT": // CZM-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "DFW": // CZM-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // CZM-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "ORD": // CZM-ORD // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of CZM

		case "DGO": // Durango/DURANGO INTL
			switch (arvl) {
				case "DFW": // DGO-DFW // Updated 01-02-2027
					result += "<!-- Updated 01-02-2027 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MMDO DGO UJ20 MOV UJ31 PNG CSI GUTZZ BOOVE7 KDFW\" readonly>";
					break;
			}
		break; // End of DGO

		case "EZE": // Buenos Aires/EZEIZA INTL/MINISTRO PISTARINI
			switch (arvl) {
				case "DFW": // EZE-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "JFK": // EZE-JFK // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // EZE-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of EZE

		case "FDF": // Fort-de-france/AIME CESAIRE
			switch (arvl) {
				case "MIA": // FDF-MIA // Updated 12-27-2026
					result += "<!-- Updated 12-27-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TFFF EMOLA A555 DUNTA UA555 ILURI Y185 ACONY Y308 FEKKO Y308 MADIZ VIICE2 KMIA\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"TFFF EMOLA2R EMOLA A555 COY RTE4 BQN katok UM348 ALBBE Y353 KNSLY M348 MEDKO UM348 OTOSI UL218 MIROM UZ539 ZEUSS VIICE2 KMIA\" readonly>";
					break;
			}
		break; // End of FDF

		case "FPO": // Freeport/GRAND BAHAMA INTL
			switch (arvl) {
				case "CLT": // FPO-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // FPO-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of FPO

		case "GCM": // Georgetown/OWEN ROBERTS INTL
			switch (arvl) {
				case "CLT": // GCM-CLT // Updated 11-28-2026
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"$OPT UCL UG448 IKBIX Y183 PEAKY Q87 VIYAP PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><b>As of 2026-11-28, opt likes GOPEY-KNOST but ZMA will reroute to Q87 before PEAKY<\/b>";
					break;
				case "DFW": // GCM-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // GCM-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "ORD": // GCM-ORD // Updated 11-28-2026
					result += "<!-- Updated 11-28-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MWCR GCM UG877 UCL UG448 IKBIX Y183 PEAKY Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MWCR GCM UG877 UCL UG448 IKBIX Y183 PEAKY Q87 VIYAP Q69 GURGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MWCR GCM UG448 ATUVI UL674 FUNKO UL465 SHARQ L465 PLNDR L214 LEV J35 MEM J187 FTZ TRTLL6 KORD\" readonly>";
					break;
				case "PHL": // GCM-PHL // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GCM

		case "GDL": // Guadalajara/MIGUEL HIDALGO Y COSTILLA INTL
			switch (arvl) {
				case "DFW": // GDL-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "PHX": // GDL-PHX // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GDL

		case "GEO": // Georgetown/CHEDDI JAGAN INTL
			switch (arvl) {
				case "JFK": // GEO-JFK // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // GEO-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GEO

		case "GGT": // Exuma/EXUMA INTL
			switch (arvl) {
				case "CLT": // GGT-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // GGT-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GGT

		case "GIG": // Rio De Janeiro/GALEAO-ANTONIO CARLOS JOBIM IN
			switch (arvl) {
				case "DFW": // GIG-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "JFK": // GIG-JFK // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // GIG-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GIG

		case "GND": // Point Salines/MAURICE BISHOP INTL
			switch (arvl) {
				case "CLT": // GND-CLT // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA":  // GND-MIA // Updated 08-22-2026
					result += "<!-- Updated 08-22-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TGPY GND ANADA L343 SATOE UL343 MALVN Y261 MADIZ VIICE2 KMIA\" readonly>";
					break;
			}
		break; // End of GND

		case "GRU": // Sao Paulo/GUARULHOS-GOV ANDRE FRANCO MON
			switch (arvl) {
				case "DFW": // GRU-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "JFK":  // GRU-JFK // Updated 08-16-2026
					result += "<!-- Updated 08-16-2026 P -->";
					result += "<br/><br/>UL452: <input style=\"width:75%\" value=\"SBGR AMVUL6A ISMOB UZ26 ILKUS UL452 TONOM UA312 LEPOD UG449 KORTO UL776 GEECE L776 MACOR L455 SAVIK Y486 MOUGH Y495 CAMRN CAMRN5 KJFK\" readonly>";
					break;
				case "MIA": // GRU-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GRU

		case "GUA": // Guatemala City/LA AURORA INTL
			switch (arvl) {
				case "DFW": // GUA-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "MIA": // GUA-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
				case "ORD": // GUA-ORD // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GUA

		case "GYE": // Guayaquil/JOSE JOAQUIN DE OLMEDO INTL
			switch (arvl) {
				case "MIA": // GYE-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of GYE

		case "HAV": // Havana/JOSE MARTI INTL
			switch (arvl) {
				case "MIA": // HAV-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of HAV

		case "HMO": // Hermosillo/GEN IGNACIO PESQUEIRA GARCIA I
			switch (arvl) {
				case "PHX": // HMO-PHX // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of HMO

		case "HOG": // Holguin/FRANK PAIS INTL
			switch (arvl) {
				case "MIA": // HOG-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of HOG

		case "HUX": // Bahias de Huatulco/BAHIAS DE HUATULCO INTL
			switch (arvl) {
				case "DFW": // HUX-DFW // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"\" readonly>"; // TODO
					break;
			}
		break; // End of HUX

// IPC skipped
// IQQ skipped

		case "KIN": // Kingston/NORMAN MANLEY INTL
			switch (arvl) {
				case "MIA": // KIN-MIA // Updated 01-01-1965
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MKJP RADOK UT172 BEMOL UL417 LENAX UL795 ALTIB UM779 ZEUSS VIICE2 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MKJP LEXUV5 VIKRO UL347 VESDA UL218 MIROM UZ539 ZEUSS VIICE2 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MKJP KEMBO A511 SIA UL332 UCL UG448 IKBIX SNDBR3 KMIA\" readonly>";
					result += "<br/><br/>East/Cuba Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MKJP PISUL G633 KEBET UM594 GOVEV UQ301 JOSES Y586 MADIZ VIICE2 KMIA\" readonly>";
					break;
			}
		break; // End of KIN

			/* DONE THRU HERE 2/6/2026 */

		case "LAP": // La Paz/GEN MANUEL MARQUEZ DE LEON INT
			switch (arvl) {
				case "DFW": // LAP-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of LAP

		case "LIM": // Lima/JORGE CHAVEZ INTL
			switch (arvl) {
				case "DFW": // LIM-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of LIM

		case "LIR": // Liberia/DANIEL ODUBER QUIROS INTL
			switch (arvl) {
				case "DFW": // LIR-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of LIR

		case "LRM": // La Romana/CASA DE CAMPO INTL
			switch (arvl) {
				case "DFW": // LRM-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of LRM

		case "MBJ": // Montego Bay/SANGSTER INTL
			switch (arvl) {
				case "DFW": // MBJ-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MBJ

		case "MDE": // Rio Negro/JOSE MARIA CORDOVA
			switch (arvl) {
				case "DFW": // MDE-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MDE

		case "MDZ": // Mendoza/EL PLUMERILLO
			switch (arvl) {
				case "DFW": // MDZ-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MDZ

		case "MEC": // Manta/ELOY ALFARO INTL
			switch (arvl) {
				case "DFW": // MEC-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MEC

		case "MEX": // Mexico City/BENITO JUAREZ INTL
			switch (arvl) {
				case "DFW": // MEX-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MEX

		case "MGA": // Managua/AUGUSTO CESAR SANDINO INTL
			switch (arvl) {
				case "DFW": // MGA-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
				case "MIA": // MGA-MIA // Updated 01-02-2027
					result += "<!-- Updated 01-02-2027 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MNMG ILESU UZ512 TALAG UA754 BTO UZ498 PABEL UL471 IKBIX SNDBR3 KMIA\" readonly>";
					result += "<br/><br/>West/Cuba Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MNMG ILESU UZ512 TALAG UA754 BTO UB881 CUN UM219 XOPGI UB646 CANOA SNDBR3 KMIA\" readonly>";
					break;
			}
		break; // End of MGA

		case "MID": // Merida/MERIDA INTL
			switch (arvl) {
				case "DFW": // MID-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MID

		case "MLM": // Morelia/GEN FRANCISCO J MUJICA INTL
			switch (arvl) {
				case "DFW": // MLM-DFW // Updated 12-29-2026
					result += "<!-- Updated 12-29-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MMMM MLM V39 BJX UJ40 SLP UJ45 MTY UJ11E NLD J22 LRD J21 SAT J23 SPURS GUTZZ BOOVE7 KDFW\" readonly>";
					break;
			}
		break; // End of MLM

		case "MTY": // Monterrey/GEN MARIANO ESCOBEDO INTL
			switch (arvl) {
				case "DFW": // MTY-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MTY

		case "MVD": // Montevideo/CARRASCO INTL/GEN C L BERISSO
			switch (arvl) {
				case "DFW": // MVD-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MVD

		case "MZT": // Mazatlan/GEN RAFAEL BUELNA INTL
			switch (arvl) {
				case "DFW": // MZT-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of MZT

		case "NAS": // Nassau/LYNDEN PINDLING INTL
			switch (arvl) {
				case "DFW": // NAS-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of NAS

		case "OAX": // Oaxaca/XOXOCOTLAN INTL
			switch (arvl) {
				case "DFW": // OAX-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of OAX

		case "PAP": // Port-au-prince/TOUSSAINT LOUVERTURE INTL
			switch (arvl) {
				case "DFW": // PAP-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of PAP

		case "PBM": // Paramaribo/J.A. PENGEL INTL
			switch (arvl) {
				case "DFW": // PBM-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of PBM

		case "PEI": // Pereira/MATECANA
			switch (arvl) {
				case "DFW": // PEI-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of PEI

		case "PIO": // Pisco/PISCO
			switch (arvl) {
				case "DFW": // PIO-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of PIO

		case "PLS": // Providenciales/PROVIDENCIALES INTL
			switch (arvl) {
				case "CLT":  // PLS-CLT // Updated 08-23-2026
					result += "<!-- Updated 08-23-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MBPV MICAS RNDLY L463 NUCAR OZENA OGGRE Y436 PITRW STOCR6 KCLT\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MBPV MICAS FODED Y308 MADIZ UCRAZ OCTAL Q77 WIGVO PONZE BANKR7 KCLT\" readonly>";
					break;
				case "DFW": // PLS-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of PLS

		case "POA": // Porto Alegre/SALGADO FILHO INTL
			switch (arvl) {
				case "DFW": // POA-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of POA

		case "POP": // Puerto Plata/GREGORIO LUPERON INTL
			switch (arvl) {
				case "CLT":  // POP-CLT // Updated 08-22-2026
					result += "<!-- Updated 08-22-2026 P -->"
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MDPP LERED L216 GTK R763 JEFFO L450 LETON L451 JAINS Y436 PITRW STOCR6 KCLT\" readonly>";
					// TODO East
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPP MALVN Y396 BITAC ZBV OCTAL Q77 WIGVO PONZE BANKR7 KCLT\" readonly>";
					break;
				case "DFW": // POP-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of POP

		case "POS": // Port-of-spain/PIARCO INTL
			switch (arvl) {
				case "DFW": // POS-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
				case "MIA":  // POS-MIA // Updated 12-27-2026
					result += "<!-- Updated 12-27-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TTPP PERRY UG449 ANADA L452 HARBG Y330 FODED Y308 MADIZ VIICE2 KMIA\" readonly>";
					break;
			}
		break; // End of POS

		case "PTP": // Pointe-a-pitre/MARYSE CONDE
			switch (arvl) {
				case "DFW": // PTP-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of PTP

		case "PTY": // Panama City/TOCUMEN INTL
			switch (arvl) {
				case "DFW": // PTY-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of PTY

		case "PUJ": // Punta Cana/PUNTA CANA INTL
			switch (arvl) {
				case "BOS": // PUJ-BOS // Updated 12-27-2026
					result += "<!-- Updated 12-27-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MDPC ASIVO L453 SAUCR Y485 YAALE Y495 OWENZ SHERL ORCHA ROBUC ROBUC3 KBOS\" readonly>";
					result += "<br/><br/>East/L459<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC CHUMA3Y CHUMA Y315 KEEKA L459 SAVIK Y486 JFK ROBUC3 KBOS\" readonly>";
					result += "<br/>West/L454<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC PNA Y315 DOZGO DONQU L454 OKONU WEBBB KENDA FERNZ OOSHN5 KBOS\" readonly>";
					result += "<br/><br/>West via ZFP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC MALVN Y396 RUMFO Y441 ZQA BR65V ZFP WOLFO AR18 FLRDA ECG JAMIE Q133 JFK ROBUC3 KBOS\" readonly>";
					break;
				case "DFW": // PUJ-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
				case "JFK": // PUJ-JFK // Updated 08-22-2026
					result += "<!-- Updated 08-22-2026 P -->";
					result += "<br/><br/>L455: <input style=\"width:75%\" value=\"MDPC CHUMA Y315 DOZGO JANMA L455 SAVIK Y486 MOUGH Y495 CAMRN CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>East/L459<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC CHUMA Y315 KEEKA L459 SAVIK Y486 MOUGH Y495 CAMRN CAMRN5 KJFK\" readonly>";
					result += "<br/>West/L453<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC PIXAR UW10 ASIVO L453 CERDA Y439 SLUKA L452 OXANA AR8 ECG KALDA Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>West via ZFP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC MALVN Y396 RUMFO Y441 ZQA BR65V ZFP WOLFO AR18 FLRDA SAGGY CHIEZ Q161 KALDA Q108 SIE CAMRN5 KJFK\" readonly>";
					break;
				case "ORD": // PUJ-ORD // Updated 12-27-2026
					result += "<!-- Updated 12-27-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MDPC ASIVO L453 MACKI L452 HAGIT L450 COUKY G504 IORIO L451 JAINS Y436 DEDDY QUIWE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC ASIVO L453 CERDA Y439 SLUKA L452 OXANA AR8 ECG KELLE MOL GEFFS J149 ROD WATSN4 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC BIBOK SGO MALVN Y396 BITAC ZBV OCTAL Q110 SHEEK Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					break;
				case "PHL": // PUJ-PHL // Updated 11-28-2026
					result += "<!-- Updated 11-28-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MDPC CHUMA Y315 DOZGO Y185 DONQU L454 OKONU DCT LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDPC DCY UL216 LERED L216 GTK BR1L BRRGO L463 NUCAR Y307 CARPX Y323 RROOO IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					break;
			}
		break; // End of PUJ

		case "PVR": // Puerto Vallarta/LIC GUSTAVO DIAZ ORDAZ INTL
			switch (arvl) {
				case "DFW": // QRO-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
				case "LAX": // PVR-LAX // Updated 12-29-2026
					result += "<!-- Updated 12-29-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MMPR BOBDI UT4 LMM UT8 PPE J93 ASUTA AMMOR OLAAA2 KLAX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MMPR BOBDI UT4 LMM UJ3 HMO J92 TUS J2 GBN J104 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					break;
				case "PHX": // PVR-PHX // Updated 12-29-2026
					result += "<!-- Updated 12-29-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MMPR BOBDI UT4 LMM UJ3 HMO J92 TUS HOTTT PINNG1 KPHX\" readonly>";
					break;
			}
		break; // End of PVR

		case "QRO": // Queretaro/QUERETARO INTL
			switch (arvl) {
				case "DFW": // QRO-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of QRO

		case "ROS": // Rosario/ISLAS MALVINAS
			switch (arvl) {
				case "DFW": // ROS-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of ROS

		case "RTB": // Roatan/JUAN MANUEL GALVEZ INTL
			switch (arvl) {
				case "DFW": // RTB-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of RTB

		case "SAL": // San Salvador/EL SALVADOR INTL
			switch (arvl) {
				case "DFW": // SAL-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SAL

		case "SAP": // San Pedro Sula/RAMON VILLEDA MORALES INTL
			switch (arvl) {
				case "DFW": // SAP-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SAP

		case "SCL": // Santiago/ARTURO MERINO BENITEZ INTL
			switch (arvl) {
				case "DFW": // SCL-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
				case "MIA": // SCL-MIA // Updated 08-15-2026
					result += "<!-- Updated 08-15-2026 -->";
					result += "<br/><br/>GYV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"SCEL VTN1R VTN UV200 BUXIS UL780 TBG UM542 SIA UM347 EPSIM UM779 ZEUSS VIICE2 KMIA\" readonly>";					
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"SCEL VTN1R VTN UV200 TOY UL302 JCL UM674 QIT BOKAN UQ102 ANRON UQ101 KILER UM779 ZEUSS VIICE2 KMIA\" readonly>";
					result += "<br/>West via ATENO<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"SCEL VTN1R VTN UV200 BUXIS UL780 ISREN UM542 ATENO UL203 LIXAS UZ593 PARRI UB767 PZA UZ751 SELEK UL345 IKBIX SNDBR3 KMIA\" readonly>";
					break;
			}
		break; // End of SCL

		case "SCU": // Santiago de Cuba/ANTONIO MACEO INTL
			switch (arvl) {
				case "DFW": // SCU-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SCU

		case "SDQ": // Santo Domingo/LAS AMERICAS INTL (JOSE F PENA
			switch (arvl) {
				case "DFW":  // SDQ-MIA // Updated 08-23-2026
					result += "<!-- Updated 08-23-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MDSD MALVN4L MALVN Y261 MADIZ VIICE2 KMIA\" readonly>";
					// todo east
					// todo west
					break;
				case "MIA":  // SDQ-MIA // Updated 08-23-2026
					result += "<!-- Updated 08-23-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MDSD MALVN Y261 MADIZ VIICE2 KMIA\" readonly>";
					break;
				case "PHL": // SDQ-PHL // Updated 08-22-2026
					result += "<!-- Updated 08-22-2026 P -->";
					result += "<br/><br/>L453: <input style=\"width:75%\" value=\"MDSD LERED L464 CERDA L453 SAUCR VIRST Y494 SILLY LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>East/L455<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDSD LERED L464 CERDA M594 MCOOP L455 SKPPR L457 OKONU WEBBB B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/>West/L451<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDSD LERED L216 GTK R763 LETON L451 JAINS Y327 IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>West via ZFP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDSD MALVN Y396 RUMFO Y441 ZQA BR65V ZFP WOLFO AR18 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					break; // MDSD MALVN Y396 RUMFO Y441 ZQA BR65V ZFP WOLFO AR18 FLRDA SAGGY CHIEZ Q161 KALDA ZJAAY JIIMS4 KPHL
			}
		break; // End of SDQ

		case "SJD": // San Jose Del Cabo/LOS CABOS INTL
			switch (arvl) {
				case "DFW": // SJD-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SJD

		case "SJO": // San Jose/JUAN SANTAMARIA INTL
			switch (arvl) {
				case "DFW": // SJO-DFW // Updated 09-04-2026
					result += "<!-- Updated 09-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"MROC NANJO3U ULAPO UA502 MGA UZ512 BZE UB753 MID UL208 DUTNA L208 SBI DCT CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MROC NANJO3U ULAPO UA502 MGA UZ498 BTO UB881 CUN UT27 PISAD L333 HRV DCT AEX DCT PNUTS BEREE3 KDFW\" readonly>";
					break;
			}
		break; // End of SJO

		case "SJU": // San Juan/LUIS MUNOZ MARIN INTL
			switch (arvl) {
				case "DFW": // SJU-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SJU

		case "SKB": // Basseterre/BRADSHAW INTL
			switch (arvl) {
				case "DFW": // SKB-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SKB

		case "SLP": // San Luis Potosi/PONCIANO ARRIAGA INTL
			switch (arvl) {
				case "DFW": // SLP-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SLP

		case "SNU": // Santa Clara/ABEL SANTAMARIA INTL
			switch (arvl) {
				case "DFW": // SNU-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SNU

		case "STI": // Santiago/CIBAO INTL
			switch (arvl) {
				case "DFW": // STI-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
				case "PHL": // STI-PHL // Updated 08-22-2026
					result += "<!-- Updated 08-22-2026 P -->";
					result += "<br/><br/>L453: <input style=\"width:75%\" value=\"MDST LERED L464 CERDA L453 SAUCR VIRST Y494 SILLY LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>East/L455<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDST LERED L464 CERDA M594 MCOOP L455 SKPPR L457 OKONU WEBBB B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/>West/L451<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDST PTA UL339 SEKAR A554 GTK R763 LETON L451 JAINS Y327 IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>West via ZFP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MDST MALVN Y396 RUMFO Y441 ZQA BR65V ZFP WOLFO AR18 FLRDA SAGGY CHIEZ Q161 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					break;
			}
		break; // End of STI

		case "STT": // St. Thomas/CYRIL E KING
			switch (arvl) {
				case "CLT": // STT-CLT // Updated 12-28-2026
					result += "<!-- Updated 12-28-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"TIST PALCO RTE6 SJU ACONY Y185 DONQU Y356 CERDA LETON L451 JAINS Y436 PITRW STOCR7 KCLT\" readonly>";
					break;
				case "DFW": // STT-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of STT

		case "STX": // St. Croix Island/HENRY E ROHLSEN
			switch (arvl) {
				case "DFW": // STX-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of STX

		case "SVD": // Kingstown/ARGYLE INTL
			switch (arvl) {
				case "DFW": // SVD-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SVD

		case "SXM": // Philipsburg/PRINCESS JULIANA INTL
			switch (arvl) {
				case "DFW": // SXM-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of SXM

		case "TFS": // Tenerife South/TENERIFE SOUTH
			switch (arvl) {
				case "DFW": // TFS-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of TFS

		case "TQO": // Tulum/FELIPE CARRILLO PUERTO INTL
			switch (arvl) {
				case "DFW": // TQO-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of TQO

		case "TRU": // Trujillo/CAP CARLOS MARTINEZ DE PINILLO
			switch (arvl) {
				case "DFW": // TRU-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of TRU

		case "UIO": // Quito/MARISCAL SUCRE INTL
			switch (arvl) {
				case "DFW": // UIO-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of UIO

		case "UVF": // Hewandorra/HEWANORRA INTL
			switch (arvl) {
				case "DFW": // UVF-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of UVF

		case "VCP": // Campinas/VIRACOPOS INTL
			switch (arvl) {
				case "DFW": // VCP-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of VCP

		case "VER": // Vera Cruz/GEN HERIBERTO JARA INTL
			switch (arvl) {
				case "DFW": // VER-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of VER

		case "VRA": // Varadero/JUAN G. GOMEZ INTL
			switch (arvl) {
				case "DFW": // VRA-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of VRA

		case "VVI": // Santa Cruz/VIRU VIRU INTL
			switch (arvl) {
				case "DFW": // VVI-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of VVI

		case "XPL": // Comayagua /PALMEROLA INTL
			switch (arvl) {
				case "DFW": // XPL-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of XPL

		case "ZIH": // Zihuatanejo/IXTAPA-ZIHUATANEJO INTL
			switch (arvl) {
				case "DFW": // ZIH-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of ZIH

		case "ZLO": // Manzanillo/COSTALEGRE INTL
			switch (arvl) {
				case "DFW": // ZLO-DFW // Updated 01-01-1965
					result += "<!-- Updated 01-01-1965 -->";
					break;
			}
		break; // End of ZLO

    }
    return result;
}
