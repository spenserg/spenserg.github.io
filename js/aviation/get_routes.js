get_routes = function(dptr = "XXX", arvl = "XXX", tail = null, ac_type = null, result = "") {
	dptr = ((dptr.length == 4) ? convert_iata(dptr) : dptr);
	arvl = ((arvl.length == 4) ? convert_iata(arvl) : arvl);

	var cdrs_last_checked = "2026-12-27";

	var cdr_obj = get_cdrs_from_doc(convert_icao(dptr), convert_icao(arvl));
	var cdr_obj_str = "<br/><br/><b>No CDRS as of " + cdrs_last_checked + "</b>";
	if (cdr_obj !== null) {
		cdr_obj_str = "<br/><br/><b>CDRS as of " + cdrs_last_checked + "</b>";
		Object.keys(cdr_obj).forEach(function(key, val) {
			cdr_obj_str += "<br/>" + key + "<span style=\"color:" +
				( (cdr_obj[key].substring(0,1).localeCompare("1") == 0) ? ("red\"> (Coord Req)") : ("green\"> (Ok to File)") ) +
				"</span>: <input style=\"width:75%\" value=\"" + cdr_obj[key].substring(1) + "\" readonly>";
		});
	}
	if (is_latin(dptr)) {
		return latin_departures (arvl, dptr, tail, ac_type, result);
	}

	switch(dptr) {

		case "ABE":
			switch(arvl) {
				case "CLT": // ABE-CLT // Updated 06-18-2025
					result += "<!-- Updated 06-18-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KABE ETX LRP EMI J48 MOL AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KABE ETX RAV J64 BURNI TYROO QUARM AIR HVQ LNDIZ PARQR7 KCLT\"; readonly>"; // CDR HV
					result += "<!-- Verified with on 06-18-2025 -->";
					result += "<br/>HV<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KABE ETX RAV J64 BURNI TYROO QUARM AIR HVQ LNDIZ PARQR7 KCLT\" readonly>";
					break;
				case "JFK": // ABE-JFK // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/>Div Recovery: <input style=\"width:75%\"; value=\"KABE SBJ CRI KJFK\" readonly>";
					break;
				case "PHL": // ABE-PHL // Updated 05-07-2026
					result = ord_departures(arvl, tail, ac_type, result);
				break;
			}
		break; // End of ABE

		case "ABI":
			switch(arvl) {
				case "DFW": // ABI-DFW // Updated 02-27-2026
					result += "<!-- Updated 02-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KABI VKTRY VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KABI UKW UKW6 KDFW\" readonly>";
					break;
			}
		break; // End of ABI

		case "ABQ":
			switch(arvl) {
				case "CLT": // ABQ-CLT // Updated 09-12-2025
					result += "<!-- Updated 09-12-2025 P -->"
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-12-2025
					result += "<br/><br/>NRP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ FYSTA3 FTI KA36W MMB TUL J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ FYSTA3 FTI KENTO J18 GCK J110 STL J134 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ MNZNO3 TXO J72 SPS TXK J52 SQS HRISN Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					break;
				case "DFW": // ABQ-DFW // Updated 09-27-2026
					result += "<!-- Updated 09-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KABQ DOOKK3 TXO TURKI VKTRY2 KDFW\" readonly>"; // CDR BV
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KABQ FYSTA3 FTI PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ DOOKK3 CME BGS GEEKY BOOVE7 KDFW\" readonly>"; // CDR VK
					result += "<br/><br/>South via FST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ DOOKK3 CME FST JCT GUTZZ BOOVE7 KDFW\" readonly>"; // CDR BG
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BGTOE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ CNX CME FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW BOOVE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ DOOKK3 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW VKTRY<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ CNX CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ CNX J15 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KABQ TXO UKW8 KDFW\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KABQ J6 TCC J76 SPS UKW8 KDFW\" readonly>";
					break;
				case "LAX": // ABQ-LAX // Updated 09-27-2026
					result += "<!-- Updated 09-27-2026 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KABQ RDRNR3 ZUN J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ ATOMK3 ATOMK RSK JASSE Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ MNZNO3 SJN J18 IPL AMMOR OLAAA2 KLAX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "ORD": // ABQ-ORD // Updated 09-27-2026
					result += "<!-- Updated 09-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KABQ FYSTA3 FTI J18 GCK J96 IRK BENKY6 KORD\" readonly>"; // CDR JV
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ ATOMK3 ATOMK ALS J13 FQF J10 LBF KP72C FOD MYRRS FYTTE7 KORD\" readonly>"; // CDR B2
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ DOOKK3 TXO J74 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>"; // CDR B1
					// result += "<br/><br/>ORD BDF 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ RDRNR3 ZUN J6 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>";
					// result += "<br/>ORD BDF 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ ATOMK3 ATOMK ALS J13 FQF BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>ORD JVL 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ FTI J18 GCK J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ TCC J6 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ ABQ J13 FQF BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					break;
				case "PHL": // ABQ-PHL // Updated 09-29-2025
					result += "<!-- Updated 09-29-2025 P -->"
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-29-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KABQ GRZZZ4 FLAVA KENTO Q176 STL VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ JEMEZ3 JEMEZ ALS J13 FQF GOORE Q114 LEONG IOW J60 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KABQ MNZNO3 TXO J72 SPS BIRLE LIT MEMFS Q34 GVE PAATS4 KPHL\" readonly>";
					break;
				case "PHX": // ABQ-PHX // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL270):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KABQ RDRNR3 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KABQ ONM DRRVR PINNG1 KPHX\" readonly>"; // CDR KS
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KABQ LARGO3 ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of ABQ

		case "AGS":
			switch(arvl) {

// AGS-BOS skipped // NO FOS ROUTES

				case "CLT": // AGS-CLT // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAGS PONZE BANKR8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KAGS CAE FLO RASLN1 KCLT\" readonly>";
					break;
				case "DFW": // AGS-DFW // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAGS JUNPR6 NOKIE MEI J20 MHZ YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><b>SAMMI/JUNPR is standard except during Masters Golf Tournament (see chart)<\/b>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAGS IRQ RMG J66 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAGS JUNPR6 NOKIE MGM MCB J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KAGS JUNPR6 NOKIE MVC MCB J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					break;

// AGS-MIA skipped // NO FOS ROUTES

				case "ORD": // AGS-ORD // Updated 10-24-2025
					result += "<!-- Updated 10-24-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KAGS IRQ J99 VXV J43 FLM BONNT ESSPO5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAGS CHATT6 CHATT SPA J83 APE FBC NOLNN ESSPO5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAGS IRQ HRS HCH RAMRD FAM FTZ TRTLL6 KORD\" readonly>";
					break;
			}
		break; // End of AGS

		case "ALB":
			switch(arvl) {
				case "CLT": // ALB-CLT // Updated 03-05-2026
					result += "<!-- Updated 03-05-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB PWL BIZEX Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB NELIE ORCHA HEADI Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR T7
					result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAYGE Q822 GONZZ Q29 JHW FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 29
					result += "<br/><br/>CLT NO CHSLY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB HNK J49 PSB Q71 GEFFS HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR N4
					result += "<br/>CLT NO PARQR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAYGE Q822 GONZZ Q29 KLYNE ROD J43 FLM SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>NE TO ATL CLT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB HNK J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>ZBW VIA HTO ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB NELIE ORCHA HEADI Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB HNK J49 PSB AIR HVQ GZG BTSEY1 KCLT\" readonly>";
					break;
				case "DCA": // ALB-DCA // Updated 09-12-2025
					result += "<!-- Updated 09-12-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB PWL BIZEX Q75 MXE CLIPR3 KDCA\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB NELIE ORCHA Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>"; // CDR T7
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAYGE Q822 GONZZ Q29 JHW CXR AIR J34 BUCKO FRDMM7 KDCA\" readonly>"; // CDR 29
					result += "<br/><br/>DC NORTH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB SYR J59 PSB SKILS5 KDCA\" readonly>";
					result += "<br/>DC NORTH 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB NELIE ORCHA Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>ZBW CZU TO ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAYGE PUPPY MEMMS PSB SKILS5 KDCA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB SYR J59 PSB SKILS5 KDCA\" readonly>"; // CDR Y5
					break;
				case "DFW": // ALB-DFW // Updated 12-11-2026
					result += "<!-- Updated 12-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB ALB J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR PJ
					// result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KALB CEDOR DANZI HNK J49 PSB Q71 GEFFS HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KALB PAYGE Q822 GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/>North: <input style=\"width:75%\" value=\"KALB GALWA PAYGE Q822 FNT J94 OBK MZV IRK J26 ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KALB PONCT Q437 CRPLR Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/>South: <input style=\"width:75%\" value=\"KALB CEDOR DANZI HNK J49 PSB Q71 BOBBD RMG VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/><br/>South via ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB CANAN TRIBS Q448 PTW J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/>Coastal<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB GDM FOXWD Q439 RIFLE HEADI Q97 SAWED GUILD Q409 SESUE PANDY TWINS NOKIE MGMRY GARTS AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/>South via MGM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KALB PONCT Q437 CRPLR Q409 SESUE PANDY TWINS NOKIE MGM J20 MHZ YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>DFW SEEVR 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB J6 HVQ Q68 RAMRD IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>ZBW VIA HNK ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB HNK J49 PSB HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>ZBW VIA SYR ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAYGE Q822 GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b><br/>"; // toddo
					break;
				case "MIA": // ALB-MIA // Updated 09-12-2025
					result += "<!-- Updated 09-12-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB PWL BIZEX Q75 GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR S5
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KALB PWL GANDE Q437 CRPLR BGBRD Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR 37
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB HNK J49 PSB Q71 BOBBD THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>NE TO FL J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB ACOVE DBABE Q448 PTW J48 MOL FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB ACOVE DBABE Q448 PTW J48 CSN FANPO Q40 MAULS FEEDS THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB NELIE ORCHA HEADI Q97 SAWED GUILD Q409 ISUZO BULZI NICKI BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL Q480 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB J6 JEFFF Q480 AIR HVQ J85 SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL Q480 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB J6 JEFFF Q480 AIR HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL Q75 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KALB PWL BIZEX Q75 GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					break;
				case "ORD": // ALB-ORD // Updated 12-11-2026
					result += "<!-- Updated 12-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB PAYGE Q822 FNT WYNDE3 KORD\" readonly>"; // CDR PJ
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAGER NOVON KENLU NOSIK ZOHAN OBSTR WYNDE3 KORD\" readonly>"; // CDR 3N
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB J6 JEFFF Q480 AIR J80 EMPTY J149 FWA WATSN4 KORD\" readonly>"; // CDR A8
					result += "<br/><br/>North via SSM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB BUGSY POLTY OXASA SSM GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR CJ
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAN KENPA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ARNII Q816 GOATR WOZEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAGER NOVON KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAGER NOVON SIKBO KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB BUGSY RADEN KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ARNII Q816 GOATR WOZEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ARNII Q816 GOATR WOZEE NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAGER NOVON SIKBO NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAGER NOVON KENLU NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB BUGSY LETAK NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>LAKE ERIE WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB PAYGE Q822 GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB J6 JEFFF Q480 CANDR RAV Q62 WATSN WATSN4 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b><br/>"; // TODDO
					break;
				case "PHL": // ALB-PHL // Updated 10-24-2025
					result += "<!-- Updated 10-24-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KALB DNY SPUDS7 KPHL\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB NELIE ORCHA RIFLE Q439 BRIGS JIIMS4 KPHL\" readonly>"; // CDR 39
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KALB ALB T291 LAAYK LVZ ETX PTW KPHL\" readonly>"; // CDR EL
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KALB DNY SPUDS7 KPHL\"; readonly>"; // CDR PJ
					break;
			}
		break; // End of ALB

		case "AMA":
			switch(arvl) {
				case "DFW": // AMA-DFW // Updated 12-11-2026
					result += "<!-- Updated 12-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAMA MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAMA MMB PER HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAMA PVW GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KAMA PNH UKW8 KDFW\" readonly>";
					break;
			}
		break; // End of AMA

		case "ATL":
			switch(arvl) {
				case "CLT": // ATL-CLT // Updated 12-06-2026
					result += "<!-- Updated 12-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL PHIIL3 PHIIL CNTLR JONZE8 KCLT\" readonly>"; // CDR RP
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL SMKEY2 BOBBD COMDY FILPZ7 KCLT\" readonly>"; // CDR SK
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL VRSTY3 NOKIE DBN SAV CHECR STOCR7 KCLT\" readonly>"; // CDR VR
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KATL EATWO SOT LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // ATL-DCA // Updated 12-06-2026
					result += "<!-- Updated 12-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL JACCC2 KELLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>"; // CDR RP
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL VRSTY3 NOKIE DBN TWINS CAE RDU FUUFF WAVES CAPSS4 KDCA\" readonly>"; // CDR VR
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL SMKEY2 BOBBD Q71 KONGO SITTR TRUPS6 KDCA\" readonly>"; // CDR SK
					break;
				case "DFW": // ATL-DFW // Updated 09-27-2026
					result += "<!-- Updated 09-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL KAJIN2 STNGA MLU YUYUN BEREE3 KDFW\" readonly>"; // CDR RP
					result += "<br/><b style=\"color:orange\">If Fkeys gives you MULTI_SEGMENT error, use: ...STNGA KM18M MLU...<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL NASSA2 YAALL J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South via AEX<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL HAALO3 SARGE GARTS AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR HA
					result += "<br/><br/>North via BNA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL PENCL2 JAACE BNA CITAN MEM J66 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>"; // CDR PE
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KATL WEONE STNGA MLU YEAGR4 KDFW\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KATL WETWO VUZ SQS YEAGR4 KDFW\" readonly>";
					break;
				case "EWR": // ATL-EWR // Updated 07-07-2025
					result += "<!-- Updated 07-07-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL PLMMR3 BURGG Q22 UMBRE QUART PHLBO4 KEWR\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL PADGT2 RAFTN FLM J43 ROD KLYNE Q29 DORET J584 SLT FQM3 KEWR\" readonly>"; // CDR PA
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL VRSTY3 NOKIE TWINS BLAAN Q99 QUART PHLBO4 KEWR\" readonly>"; // CDR VR
					break;
				case "LAX": // ATL-LAX // Updated 03-23-2026
					result += "<!-- Updated 03-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL NASSA2 YAALL J14 PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR RP
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL PENCL2 JAACE BNA ARG OKM IFI EZEEE FTI GUP J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR PE
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL NASSA2 NASSA VLKNN Q30 IZAAC ELD FUZ J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>North via STL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL PENCL2 JAACE BNA J45 STL J24 MCI J80 HLC SKYWR Q90 DNERO ANJLL4 KLAX\" readonly>";  // Based on CDR PE
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/>South via LSU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL HAALO3 SARGE CEW J2 LSU ROKIT CLL Q4 ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					/* TODO
					result += "<br/><br/>ABI: <input style=\"width:75%\" value=\"KATL NASSA2 VUZ SQS J52 TXK J42 ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>ELP: <input style=\"width:75%\" value=\"KATL POUNC2 GRGIA ARNNY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT J86 ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>LEV WEST: <input style=\"width:75%\" value=\"KATL POUNC2 GRGIA ARNNY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>PNH 1: <input style=\"width:75%\" value=\"KATL NASSA2 YAALL J14 PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>PNH 2: <input style=\"width:75%\" value=\"KATL NASSA2 VUZ J14 PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>ROCKIES SOUTH 2: <input style=\"width:75%\" value=\"KATL NASSA2 VUZ SQS EIC FUZ J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>TUL 1: <input style=\"width:75%\" value=\"KATL CUTTN2 HANKO MEM ARG TUL MMB FTI J8 GUP J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL WEONE VUZ J14 PNH J78 DRK J231 TNP BASET5 KLAX\" readonly>";
					*/
					break;
				case "MIA": // ATL-MIA // Updated 03-22-2026
					result += "<!-- Updated 03-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL BANNG3 LUCKK HONID FROGZ5 KMIA\" readonly>"; // CDR RP
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL GAIRY2 IRQ FISHO Q93 DEBRL CSTAL3 KMIA\" readonly>"; // CDR GA
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL POUNC2 POUNC GRGIA MGMRY ACORI FROGZ5 KMIA\" readonly>"; // CDR PC
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL MCN AMG CRG OMN ANNEY4 KMIA\" readonly>";
					break;
				case "ORD": // ATL-ORD // Updated 09-06-2026
					result += "<!-- Updated 09-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL VARNM2 GLAZR Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR RP
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL PLMMR3 BURGG DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR PL
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL CUTTN2 HANKO SMITZ BEATS J151 FAM FTZ TRTLL6 KORD\" readonly>"; // CDR CU
					// result += "<br/><br/>ORD NO VEECK: <input style=\"width:75%\" value=\"KATL SMKEY2 BOBBD Q71 ATUME HVQ BIGLE PSKUR WEEVR Q62 WATSN WATSN4 KORD\" readonly>";
					// result += "<br/>ORD NO VEECK WATSN: <input style=\"width:75%\" value=\"KATL SMKEY2 BOBBD Q71 ATUME HVQ WWSHR RRONS EMMMA WYNDE3 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KATL NOTWO VXV J43 ROD FWA KORD\" readonly>";
					break;
				case "PHL": // ATL-PHL // Updated 08-22-2025
					result += "<!-- Updated 08-22-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL PLMMR3 BURGG Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL PHIIL3 HRTWL Q64 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL SMKEY2 BOBBD Q71 KONGO Q34 GVE PAATS4 KPHL\" readonly>"; // CDR SK
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KATL EAONE SPA GSO RIC SIE KPHL\" readonly>";
					break;
				case "PHX": // ATL-PHX // Updated 12-11-2025
					result += "<!-- Updated 12-11-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref but this is what Delta usually files and what ZTL probably expects
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KATL NASSA2 YAALL J14 IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL PENCL2 JAACE BNA KM42K OSW LBL CIM J96 GUP EAGUL6 KPHX\" readonly>"; // Based on CDR PE
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KATL NASSA2 NASSA VLKNN Q30 IZAAC SUTTN J52 TXK FUZ ABI J50 ELP DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/>South via HRV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL POUNC2 GRGIA ARNNY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>GTH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL NASSA2 VUZ SQS J52 TXK BYP UKW GTH TXO J72 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KATL POUNC2 GRGIA ARNNY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KATL WETWO VLKNN Q30 IZAAC KF24G KF27A ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of ATL

		case "AUS":
			switch(arvl) {
				case "ATL": // AUS-ATL // Updated 12-11-2025
					result += "<!-- Updated 12-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI LFK AEX MERDN ORRKK GNDLF3 KATL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ J42 TXK Q34 MEMFS HUTCC KNSAW RUSSA GLAVN2 KATL\" readonly>"; // CDR 9H
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 JAYJO TNV LSU PAYTN SHYRE HOBTT3 KATL\" readonly>"; // CDR 3X
					result += "<br/><br/>ATL NO HOBTT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ J42 TXK Q34 MEMFS HUTCC KNSAW RUSSA GLAVN2 KATL\" readonly>";
					break;
// FOS ROUTE: result += "<br/><input style=\"width:75%\"; value=\"KAUS ILEXY4 JAYJO TNV AEX MEI DUUCK ORRKK HOBTT2 KATL\" readonly>";

				case "CLT": // AUS-CLT // Updated 06-03-2025
					result += "<!-- Updated 06-03-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 06-03-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI AEX MEI LGC BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI TXK Q34 MEMFS TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><b>For a bit farther west, file: KAUS ELOEL3 KLNGR FUZ TXK Q34...<\/b>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH GUSTI AWDAD SJI J2 CEW ALLMA PONZE BANKR8 KCLT\" readonly>"; // CDR 0J
					result += "<br/><br/>CLT NO JONZE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ Q184 MERDN PONZE BANKR8 KCLT\" readonly>"; // CDR 9J
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS CWK7 ACT GGG ELD SQS VUZ GQO VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // AUS-DFW // Updated 03-06-2026
					result += "<!-- Updated 03-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS ELOEL3 FORSS GUTZZ BOOVE7 KDFW\" readonly>"; // CDR 0S
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI BLTWY CRIED BEREE3 KDFW\" readonly>"; // CDR 3S
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS MUCKY3 MUCKY JCT SJT GEEKY BOOVE7 KDFW\" readonly>"; // CDR 7S
					result += "<br/><br/>Below FL240<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS CWK7 NAVYS YEAGR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS CWK7 NAVYS YEAGR4 KDFW\" readonly>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS CWK7 ACT YEAGR4 KDFW\" readonly>";
					break;
				case "JFK": // AUS-JFK // Updated 12-13-2026
					result += "<!-- Updated 12-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI LFK AEX J50 MCB CATLN Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					// as of 2026-12-13 ZHU requests above route
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI LFK SUTTN J29 CARIN MEMFS Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>"; // CDR 0F
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH J2 CEW ALLMA TEEEM Q109 JOHAR RREGG Q117 KALDA Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>North via STL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 JAYJO TNV FZT MLC RZC STL VHP RINTE KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>"; // CDR 3T
					// result += "<br/><br/>LEV EAST 2: <input style=\"width:75%\" value=\"KAUS SAYBR3 SAYBR ELD MERDN Q184 ARNNY FRDDO NOKIE TWINS PANDY Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH GUSTI AWDAD SJI J2 CEW ALLMA TEEEM Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>HITMN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA SLENA CRP J29 CARIN MEMFS Q34 SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ TUL J87 JOT LOGGR SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ Q184 ARNNY FRDDO FIGEY Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>MGM 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ Q184 ARNNY FRDDO NOKIE TWINS PANDY Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>VLKNN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ UIM ELD IZAAC Q30 VLKNN THRSR FIGEY Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					break;
				case "LAX": // AUS-LAX // Updated 05-13-2026
					result += "<!-- Updated 05-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS MUCKY3 MUCKY JCT J2 ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // Based on CDR 7X
					result += "<br/><b>If Jackal sua active:  ..  ELP J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 ABI TXO J72 ABQ J78 DRK GABBL HLYWD1 KLAX\" readonly>"; // CDR 9X
					result += "<br/><b>If LANCER sua is active: KAUS ELOEL3 ABI DUMPS TXO ...<\/b>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA KINEY OBGIY AGNID CUS SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // CDR 0W
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KAUS JCT J2 ELP J50 SSO J4 TNP BASET5 KLAX\" readonly>";
					result += "<br/><br/>MEX OBGIY WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA KINEY OBGIY AGNID CUS SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>MEX OBGIY WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA KINEY OBGIY AGNID IMEXA AXASA ASUTA AMMOR OLAAA2 KLAX\" readonly>";
					result += "<br/>NO EWM ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS MUCKY3 MUCKY JCT Q20 CNX ONM PXR BXK J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					break;
				case "MIA": // AUS-MIA // Updated 09-14-2026
					result += "<!-- Updated 09-14-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>"; // CDR 0Q
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH J2 DEFUN FROGZ5 KMIA\" readonly>"; // CDR 0L
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ J42 TXK SQS VUZ LGC HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><b>Via MEM:<\/b> .. <input style=\"width:23em\" value=\"TXK Q34 MEMFS MSL LGC HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA SLENA CRP PSX SBIRD LEV Y290 DOWRY FROGZ5 KMIA\" readonly>"; // CDR 6Q
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH VUH KELPP ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/>Full OW via CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA THX CRP PSXRH KELPP GPTCK MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/>Full OW via EYW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA THX CRP PSXRH KELPP GPTCK MINOW EYW DVALL4 KMIA\" readonly>";
					result += "<br/><br/>South via MEX<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA THX CRP J25 BRO RADAS UT22 VESKO UT11 OMVOM UR522 XOPGI UB646 CANOA Y196 LULLS EYW DVALL4 KMIA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KAUS CWK7 TNV J87 IAH SZW RSW PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // AUS-ORD // Updated 06-04-2025 // Mandatory Routes checked
					result += "<!-- Updated 06-04-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ MLC RZC SGF WELTS SHAIN2 KORD\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ TUL J25 MCI J26 IRK BENKY6 KORD\" readonly>"; // CDR 0N
					result += "<br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI LFK SUTTN J29 CARIN MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR 0B
					result += "<br/><br/>ORD BDF 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ TXK Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD JVL 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ J42 TXK Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD JVL BDF 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA THX CRP J22 MCB MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD OXI ROYKO<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS MUCKY3 MUCKY JCT SJT ABI TUL J25 MCI J26 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS AUS7 AGJ FUZ RZC SGF BAYLI BDF8 KORD\" readonly>";
					break;
				case "PHL": // AUS-PHL // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI LFK SUTTN J29 CARIN MEMFS Q34 GVE PAATS4 KPHL\" readonly>"; // CDR 3X
					result += "<br/><b>North Dptr: <input style=\"width:18em\" value=\"KAUS ELOEL3 KLNGR FUZ J42 TXK Q34\" readonly> .. <\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ MLC RZC STL VHP RINTE JST BOJID4 KPHL\" readonly>"; // CDR 0T
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH GUSTI Q22 BEARI BBDOL PAATS4 KPHL\" readonly>"; // CDR 0M
					result += "<br/><br/>North/ZID Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ TUL J87 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR 0E
					result += "<br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH GUSTI AWDAD SJI J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR 0C
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ILEXY4 ZENZI IAH GUSTI AWDAD SJI J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>HITMN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA SLENA CRP J29 CARIN MEMFS Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS MUCKY3 MUCKY ABI TUL J87 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ Q184 ARNNY FRDDO TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>MGM 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ Q184 ARNNY FRDDO NOKIE TWINS BLAAN Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>VLKNN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 KLNGR FUZ UIM ELD IZAAC Q30 VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					break;
				case "PHX": // AUS-PHX // Updated 03-14-2026
					result += "<!-- Updated 03-14-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS MUCKY3 MUCKY FST J2 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 ABI CNX ZUN EAGUL6 KPHX\" readonly>"; // CDR 9X
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA KINEY DLF FST J86 ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR 6X
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS JCT J2 ELP J50 SSO SUNSS8 KPHX\" readonly>";
					result += "<br/><br/>MEX OBGIY WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA KINEY OBGIY AGNID CUS DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>MEX OBGIY WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA KINEY OBGIY AGNID VYLLA TUS HOTTT PINNG1 KPHX\" readonly>";
					break;
				case "SNA": // AUS-SNA // Updated 06-04-2025
					result += "<!-- Updated 06-04-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAUS MUCKY3 MUCKY JCT J86 ELP SKTTR EMLLD DSNEE6 KSNA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAUS ELOEL3 ABI TXO J72 ABQ J78 DRK HIMDU DSNEE6 KSNA\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAUS BNDIA3 BNDIA KINEY OBGIY AGNID CUS SSO J4 BXK EMLLD DSNEE6 KSNA\" readonly>"; // CDR 0W
					break;
			}
		break; // End of AUS

		case "AVL":
			switch(arvl) {
				case "CLT": // AVL-CLT // Updated 02-12-2026
					result += "<!-- Updated 02-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL120):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVL JJENY KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAVL SUZNN PARQR PARQR7 KCLT\" readonly>";
					break;
				case "DCA": // AVL-DCA // Updated 10-25-2025
					result += "<!-- Updated 10-25-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVL SUG COLZI FAK WAVES CAPSS4 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "DFW": // AVL-DFW // Updated 02-12-2026
					result += "<!-- Updated 02-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVL SOT VXV BNA MEM LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAVL SOT VXV J46 ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAVL GQO VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAVL SOT KI42Q IIU J78 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/><b>Via SGF: .. IIU J8 SGF J98 TUL .. <\/b>";
					result += "<br/>South via MEI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAVL GQO VUZ MEI MHZ YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KAVL HRS VUZ SQS YEAGR4 KDFW\" readonly>";
					break;

// AVL-LGA skipped // no fos routes

				case "MIA": // AVL-MIA // Updated 02-12-2026
					result += "<!-- Updated 02-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVL SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAVL SPA CAE PITRW Y436 EBEAR DUUNK Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KAVL ODF THRSR HONID FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;

// AVL-ORD skipped // no fos routes

				case "PHL": // AVL-PHL // Updated 02-12-2026
					result += "<!-- Updated 02-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVL SUG NYBLK Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of AVL

		case "AVP":
			switch(arvl) {
				case "CLT": // AVP-CLT // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVP LVZ T212 DIANO LRP GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KAVP LVZ T212 SEG JST PSYKO Q71 WISTA LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVP LVZ LRP GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "ORD": // AVP-ORD // Updated 10-25-2025
					result += "<!-- Updated 10-25-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KAVP DGRAF Q436 KAYYS WYNDE3 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of AVP

		case "BDL":
			switch(arvl) {
				case "CLT": // BDL-CLT // Updated 06-04-2025
					result += "<!-- Updated 06-04-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL VEERS PWL BIZEX Q75 GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR HNK J49 PSB Q71 GEFFS HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR N4
					result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CSTL9 CCC Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR T7
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL BDL CMK SBJ ARD OTT GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DCA": // BDL-DCA // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL THUMB1 CCC TOPRR Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>"; // CDR PJ
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM PUPPY MEMMS PSB SKILS5 KDCA\" readonly>"; // CDR PM
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR HNK J49 PSB SKILS5 KDCA\" readonly>"; // CDR N4
					result += "<br/><br/>DC N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM SYR J59 PSB SKILS5 KDCA\" readonly>";
					result += "<br/>DC N 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBDL THUMB1 CCC TOPRR Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>ZBW CZU TO ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM PUPPY MEMMS PSB SKILS5 KDCA\" readonly>";
					break;
				case "DFW": // BDL-DFW // Updated 05-20-2026
					result += "<!-- Updated 05-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL VEERS PWL BASYE Q406 BWZ J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR PJ
					result += "<br/><b>As of 2025-12-26, Fkeys flags .. BASYE Q406 BWZ.. as a violation but its the same thing as ..BASYE DBABE BWZ..<\/b>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM Q822 GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR 29
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL VEERS PWL BASYE Q448 PTW J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR A4
					result += "<br/><br/>North via DTW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR PONCT Q82 JHW J554 CRL RBS J19 STL FSM RRNET BRDJE5 KDFW\" readonly>";
					result += "<br/>South via AEX<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL THUMB1 CCC Q97 SAWED GUILD Q409 SESUE PANDY TWINS NOKIE MGMRY GARTS AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR T7
					result += "<br/><br/>NW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM Q822 FNT J94 OBK MZV IRK J26 ICT IRW IBAKE VKTRY2 KDFW\" readonly>"; // CDR 22
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBDL HNK J49 PSB AIR J110 STL J8 SGF FSM FINGR1 KDFW\" readonly>";
					result += "<br/><br/>DFW SEEVR 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL VEERS PWL BASYE Q406 BWZ J6 HVQ Q68 RAMRD IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>ZBW VIA HNK ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR HNK J49 PSB HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>ZBW VIA SYR ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM Q822 GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					break;
				case "MIA": // BDL-MIA // Updated 06-04-2025 // Mandatory Routes checked
					result += "<!-- Updated 06-04-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL CSTL9 CCC Q97 KALDA Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBDL CSTL9 CCC Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR PL
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL VEERS PWL BASYE Q448 PTW J48 CSN FANPO Q40 MAULS FEEDS THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 42
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL CCC GEDIC J174 ORF ISO J121 CHS CAKET Q97 KENLL OMN KMIA\" readonly>";
					break;
				case "ORD": // BDL-ORD // Updated 06-04-2025
					result += "<!-- Updated 06-04-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL CTR CAM Q822 FNT WYNDE3 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM PAGER NOVON KENPA OBSTR WYNDE3 KORD\" readonly>"; // CDR 2K
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL VEERS PWL IGN Q480 AIR J80 EMPTY J149 FWA WATSN4 KORD\" readonly>"; // CDR A8
					result += "<br/><br/>North via SSM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM BUGSY POLTY OXASA SSM GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR CJ
					result += "<br/><br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM PAGER NOVON SIKBO KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM BUGSY RADEN KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>LAKE ERIE WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBDL CTR CAM Q822 GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBDL HNK J49 PSB J60 DJB KORD\"; readonly>";
					break;
				case "PHL": // BDL-PHL // Updated 12-13-2026
					result += "<!-- Updated 12-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL160):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL THUMB1 CCC MANTA Q439 BRIGS JIIMS4 KPHL\" readonly>"; // CDR PJ
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBDL CTR DNY SPUDS7 KPHL\" readonly>"; // CDR D1
					result += "<br/><input style=\"width:75%\"; value=\"KBDL MAD BEADS T358 BRIGS ACY V184 OOD KPHL\"; readonly>";
					break;
			}
		break; // End of BDL

		case "BFL":
			switch(arvl) {
				case "DFW": // BFL-DFW // Updated 12-04-2026
					result += "<!-- Updated 12-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBFL MARIC4 LHS PMD J65 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL MARIC4 LHS PMD J6 ABQ J72 TURKI VKTRY2 KDFW\" readonly>";
					//result += "<br/><br/>DFW WEST: <input style=\"width:75%\" value=\"KBFL MARIC4 LHS BOILE Q4 ZEBOL TFD J50 ELP J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					result += "<br/><br/>MOJAVE EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL EHF V23 GMN LAX TRM BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL EHF V23 GMN LAX JLI IPL J2 GBN J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					break;
				case "PHX": // BFL-PHX // Updated 12-04-2026
					result += "<!-- Updated 12-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBFL MARIC4 LHS PMD J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL MARIC4 LHS PMD J6 HEC PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL MARIC4 EHF V23 GMN LAX JLI IPL J2 HOGGZ HYDRR1 KPHX\" readonly>"; // Based on CDR SE
					result += "<br/><br/>MOJAVE EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL MARIC4 EHF V23 GMN LAX TRM BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL MARIC4 EHF V23 GMN LAX TRM BLH HYDRR1 KPHX\" readonly>"; // CDR ME
					result += "<br/>SPRINGS EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBFL MARIC4 EHF V23 GMN LAX JLI IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					break;
			}
		break; // End of BFL

		case "BGR":
			switch(arvl) {
				case "CLT": // BGR-CLT // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBGR KAYCC KYLOH NELIE Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR BGR FRIAR Q439 KALDA Q64 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR GONZZ Q29 JHW FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 29
					result += "<br/><br/>NE TO ATL CLT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR ALB J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>ZBW VIA HTO ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR BEEKN Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					break;
				case "DCA": // BGR-DCA // Updated 09-28-2025
					result += "<!-- Updated 09-28-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBGR KAYCC KYLOH NELIE Q75 MXE CLIPR3 KDCA\" readonly>"; // CDR PB
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBGR BEEKN Q439 RIFLE Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>"; // CDR PJ
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR SYR J59 PSB SKILS5 KDCA\" readonly>"; // CDR Y5
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/><br/>DC NORTH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR SYR J59 PSB SKILS5 KDCA\" readonly>";
					result += "<br/>DC NORTH 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBGR BEEKN Q439 RIFLE Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>ZBW CZU TO ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR PUPPY MEMMS PSB SKILS5 KDCA\" readonly>";
					break;
				case "DFW": // BGR-DFW // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-12-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBGR ENE Q480 BAF Q406 BWZ J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBGR KRAZZ Q29 KLYNE PXV ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR ENE Q480 BAF Q448 PTW J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North via JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBGR ALB LOXXE Q82 JHW J554 GIJ J146 JOT IRK J26 ICT HOFFF VKTRY2 KDFW\" readonly>";
					break;
				case "LGA": // BGR-LGA // Updated 10-25-2025
					result += "<!-- Updated 10-25-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBGR BGR CAM V123 ALB HAARP4 KLGA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "ORD": // BGR-ORD // Updated 10-24-2025
					result += "<!-- Updated 10-24-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBGR GONZZ Q822 FNT WYNDE3 KORD\" readonly>"; // CDR PJ
					result += "<br/><br/>LAKE ERIE WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBGR GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					break;
/* BGR-ORD FOS ROUTES:
KBGR BTV ART IGSEB Q913 DERLO Q822 FNT WYNDE3 KORD
KBGR CABCI Q913 DERLO Q822 FNT WYNDE3 KORD
KBGR GONZZ Q29 DORET DJB ZANLA WATSN4 KORD
*/

				case "PHL": // BGR-PHL // Updated 09-28-2025
					result += "<!-- Updated 09-28-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBGR BEEKN Q439 BRIGS JIIMS4 KPHL\" readonly>"; // CDR PJ
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBGR BGR FRIAR J49 ALB DNY SLATT6 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBGR CAM ALB DNY SPUDS7 KPHL\"; readonly>"; // CDR D1
					break;
			}
		break; // End of BGR

		case "BHM":
			switch(arvl) {
				case "CLT": // BHM-CLT // Updated 06-20-2025
					result += "<!-- Updated 06-20-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBHM CHEHA BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBHM GQO COMDY FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBHM LGC MCN DBN SAV CHECR STOCR7 KCLT\" readonly>";
					break;
				case "DCA": // BHM-DCA // Updated 10-29-2025
					result += "<!-- Updated 10-29-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBHM CHEHA ATL KELLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "DFW": // BHM-DFW // Updated 06-20-2025
					result += "<!-- Updated 06-20-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBHM JOEYE IGB MLU YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><b>JOEYE included for atc strip dptr fix<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBHM JOEYE IGB LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBHM JOEYE IGB MCB J22 LCH J2 IAH CWK GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBHM JOEYE IGB SQS YEAGR4 KDFW\" readonly>";
					break;
				case "MIA": // BHM-MIA // Updated 06-20-2025
					result += "<!-- Updated 06-20-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBHM MGMRY ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBHM CHEHA THRSR IRQ FISHO DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBHM JOEYE IGB MCB HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/>MIA VIA MOGAE: <input style=\"width:75%\" value=\"KBHM CHEHA THRSR IRQ FISHO Q93 WOPNR Q97 EBAYY MOGAE BNFSH3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBHM LGC GEF CTY PIE PALMZ2 KMIA\" readonly>";
					break;
				case "OKC": // BHM-OKC // Updated 10-29-2025
					result += "<!-- Updated 10-29-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBHM VUZ J14 IRW KOKC\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "ORD": // BHM-ORD // Updated 10-29-2025
					result += "<!-- Updated 10-29-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"BHM KELCC FTZ TRTLL6 ORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBHM RHETT BNA STREP FWA WATSN4 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;

/* BHM-PHL skipped
FOS ROUTES:
KBHM MRICA GAD SITTR Q34 GVE PAATS4 KPHL
KBHM CHEHA THRSR BURGG Q22 BEARI BBDOL PAATS4 KPHL
KBHM RHETT RQZ BWG CVG APE JST BOJID2 KPHL
KBHM RHETT BNA CREEP BLISS J152 JST BOJID2 KPHL
*/

			}
		break; // End of BHM

		case "BIL":
			switch(arvl) {
				case "DFW": // BIL-DFW // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-12-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBIL BIL J136 MBW PUB J17 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBIL GAITZ GRYNS CZI HCT ICT TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBIL OCS JNC J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North/ZDV Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBIL BIL J16 DPR OVR J41 MCI TUL HITUG SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "ORD": // BIL-ORD // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-12-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBIL BIL JELRO Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBIL BIL MLS DIK J36 GEP J70 BAE LYNNI ERNNY8 KORD\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBIL BIL J13 DDY BFF LNK IRK SHAIN2 KORD\" readonly>";
					break;
				case "PHX": // BIL-PHX // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-12-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBIL BIL DNW FFU J11 BCE CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBIL BIL J713 BOY EKR MTJ RSK GUP EAGUL6 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of BIL

		case "BNA":
			switch(arvl) {
				case "CLT": // BNA-CLT // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL270):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA TAZMO5 BURME COMDY FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBNA KRSTA4 OLSIE YOCKY TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBNA FLAME5 GENDE GSU BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // BNA-DFW // Updated 10-29-2026
					result += "<!-- Updated 10-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA DANLS5 TPEEE LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA PARDN5 HODJS ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR SQS YUYUN WHINY4 KDFW\" readonly>";
					result += "<br/><br/>North via TUL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA GDOGG4 FAPER PXV J78 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>DFW EAST 2 SOUTH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR SQS AEX DAS IAH CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBNA MEM LIT FINGR9 KDFW\" readonly>";
					break;
				case "JFK": // BNA-JFK // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA TAZMO5 BURME VXV IDDAA Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA KRSTA4 OLSIE IIU ROD DJB JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBNA TIPPN4 DENST RMG AHN YUTEE Q172 OKNEE Q409 GUILD Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "LAS": // BNA-LAS // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-02-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBNA PARDN5 HODJS ARG J46 TUL AGGIY Q162 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA PARDN5 HODJS ARG KF33E IRW J14 PNH J6 ZUN HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/><b>If weather ARG-RZC, replace /ARG KF33E/ with /KM33K/</b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA PARDN5 NAKIY SGF ICT GCK J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR SQS TXK SPS J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/><br/>North via MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA GDOGG4 FAPER PXV STL J24 MCI J80 HLC HGO J197 DVC TYEGR CHOWW4 KLAS\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR CRAMM Q32 ELD FUZ J42 ABI J66 EWM J4 SSO ELLDA RKSTR4 KLAS\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA ARG J46 TUL IFI BGD FTI J8 GUP J72 PGS ISHEE2 KLAS\" readonly>";
					break;
				case "LAX": // BNA-LAX // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-02-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBNA PARDN5 HODJS ARG FSM IRW J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><b>South dptr:  KBNA DANLS5 TPEEE FSM IRW .. <\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA PARDN5 NAKIY SGF ICT GCK J110 RSK JASSE Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR CRAMM Q32 ELD FUZ J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><b>If Jackal sua active:  ..  EWM J4 SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North via HLC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA GDOGG4 FAPER PXV STL J24 MCI J80 HLC SKWYR Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/>South via AUS<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR MHZ AEX CLL Q4 ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA ARG J46 TUL IFI BGD FTI J8 GUP J72 PGS BASET5 KLAX\" readonly>";
					// result += "<br/><br/>ABI: <input style=\"width:75%\" value=\"KBNA DANLS5 TPEEE MEM TXK J42 ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					// result += "<br/>PNH 1: <input style=\"width:75%\" value=\"KBNA DANLS5 TPEEE MEM J66 LIT J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA J46 TUL J78 PKE J104 TNP BASET5 KLAX\" readonly>";
					break;
				case "LGA": // BNA-LGA // Updated 07-29-2026
					result += "<!-- Updated 07-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA KRSTA4 OLSIE IIU Q139 CREEP Q29 WWSHR TEESY Q186 WEVEL ETG MIP4 KLGA\" readonly>";
					break;
				case "MIA": // BNA-MIA // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA FLAME5 GENDE ACORI FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA TIPPN4 DENST RMG MCN CRG DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA TAZMO5 BURME VXV SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR MEI J31 HRV Q105 BLVNS Y290 BAGGS RSW PALMZ2 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA RMG AMG CRG OMN ANNEY4 KMIA\" readonly>";
					break;
				case "ORD": // BNA-ORD // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL320):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBNA KRSTA4 OLSIE IIU HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East (Max FL320)<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA CHADM5 MUNNY ENGRA Q65 RINTE FWA WATSN4 KORD\" readonly>";
					result += "<br/>West (Max FL320)<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA PARDN5 NAKIY FAM FTZ TRTLL6 KORD\" readonly>";
					// result += "<br/><b>BENKY Arvl: KBNA HGGRD3 TINGS J45 STL MAGOO BFORD BENKY6 KORD<\/b>";
					result += "<br/><br/>West via SGF<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBNA PARDN5 HODJS ARG SGF IRK SHAIN2 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV (Max FL320)</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBNA BWG VHP OXI KORD\" readonly>";
					break;
				case "PHL": // BNA-PHL // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA CHADM5 MUNNY TONIO Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/><br/>North/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA GDOGG4 FAPER VHP ROD JST BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBNA TAZMO5 BURME VXV IDDAA Q64 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>South via ATL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBNA TIPPN4 DENST RMG HRTWL Q64 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					// KBNA VXV..
					break;
				case "PHX": // BNA-PHX // Updated 10-18-2026
					result += "<!-- Updated 10-18-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-02-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBNA DANLS5 TPEEE ECIGE FSM IRW J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA PARDN5 NAKIY SGF MAKES TOTOE Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR CRAMM Q32 ELD FUZ J42 ABI J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North via HLC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA GDOGG4 FAPER PXV STL J24 MCI J80 GLD J146 HBU J128 GCN TENTS KPHX\" readonly>";
					result += "<br/>South via AUS<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBNA DRURY5 JALAR MHZ AEX CLL Q4 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBNA ARG J46 TUL IFI BGD FTI J8 GUP BUNTR3 KPHX\" readonly>";
			}
		break; // End of BNA

		case "BOI":
			switch(arvl) {
				case "DFW": // BOI-DFW // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-22-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBOI ROARR BYI Q154 KENTO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b>As of 2026-11-27 optimize will pick PNH-MDANO but it usually gets rerouted .. EZEEE MDANO VKTRY<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOI BOI J163 OCS J52 HGO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOI BROPH Q73 CRITO MLF J58 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>NE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOI BOI J54 CKW CYS LEWOY Q148 BVO HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>SW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOI BROPH Q73 CRITO MLF J58 RSK J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBOI BOI3 BOI J54 PIH J20 LAA J168 SPS KDFW\" readonly>";
					break;
				case "ORD": // BOI-ORD // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOI FETHR DBS J82 FSD ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North/ZDV Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOI BOI J7 LKT BIL J16 DPR UFFDA Q156 HSTIN ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOI BROPH TWF J15 TCH J173 EKR J116 FQF J80 CATTS AGENT J96 IRK SHAIN2 KORD\" readonly>";
					break;
				case "PHX": // BOI-PHX // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOI ROARR BROPH Q73 WINEN Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOI GOWEN4 FIMGU HYVAL REO J7 FMG J92 BLD PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBOI BOI3 BOI J15 TCH J11 DRK COYOT5 KPHX\" readonly>";
					break;
			}
		break; // End of BOI

		case "BOS":
			switch(arvl) {
				case "CLT": // BOS-CLT // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS PATSS7 PATSS NELIE Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE HEADI Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR T7
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 JHW FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 29
					// result += "<br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BRUWN7 BRUWN BORQE JENYY BEHHR Y488 STERN Y493 TUBBS DIZNY Y436 PITRW STOCR7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBOS BURDY PVD J55 HOFFI J79 VILLS J37 LYH KCLT\" readonly>";
					result += "<br/><br/>NE TO ATL CLT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS REVSS6 REVSS CTR HNK J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>ZBW VIA HNK ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS REVSS6 REVSS CTR HNK J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR N4
					result += "<br/>ZBW VIA HTO ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE HEADI Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/>ZBW VIA SYR ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS REVSS6 REVSS CTR SYR J59 PSB HVQ LNDIZ PARQR7 KCLT\" readonly>";
					break;
				case "DCA": // BOS-DCA // Updated 02-12-2026
					result += "<!-- Updated 02-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS PATSS7 PATSS NELIE Q75 MXE CLIPR3 KDCA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>"; // CDR PJ
					result += "<br/><b>East rte is also a listed pref route as of 02-12-2026<\/b>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 JHW CXR AIR J34 BUCKO FRDMM7 KDCA\" readonly>"; // CDR 29
					result += "<br/><br/>DC N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND SYR J59 PSB SKILS5 KDCA\" readonly>";
					result += "<br/>DC N 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>ZBW CZU TO ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM PUPPY MEMMS PSB SKILS5 KDCA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS PVD HOFFI J79 JFK J146 FJC HAR BUCKO KDCA\" readonly>";
					break;
				case "DFW": // BOS-DFW // Updated 05-01-2026
					result += "<!-- Updated 05-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR PJ
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 FNT J94 OBK MZV IRK J26 ICT HOFFF VKTRY2 KDFW\" readonly>"; // Based on CDR 22
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR A4
					result += "<br/><br/>SE Arvl<span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE HEADI Q97 SAWED GUILD Q409 SESUE PANDY TWINS NOKIE MGM J20 MHZ YUYUN BEREE3 KDFW\" readonly>"; // Based on CDR T7
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBOS LOGAN4 BLZZR BAF IGN HUO LVZ SLT CXR DJB FWA BVT SPI SGF RZC FSM WILBR9 KDFW\" readonly>";
					result += "<br/><br/>DFW SEEVR 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ Q68 RAMRD IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>ZBW VIA HNK ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS REVSS6 REVSS CTR HNK J49 PSB HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>ZBW VIA SYR ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					break;
				case "JFK": // BOS-JFK // Updated 10-31-2025
					result += "<!-- Updated 10-31-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS BUZRD SEY PARCH4 KJFK\" readonly>"; // CDR PJ
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM PONCT PUCKY1 KJFK\" readonly>"; // CDR GN
					result += "<br/><br/>SERBOS 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BURDY T358 SEY ARCAV ORCHA CCC V46 DPK KJFK\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS LOGAN4 BLZZR BAF IGN IGN1 KJFK\" readonly>";
					// result += "<br/><input style=\"width:75%\"; value=\"KBOS SSOXS7 SSOXS BUZRD SEY PARCH4 KJFK\"; readonly>"; // CDR PJ
					// KBOS BLZZR6 BLZZR BAF V405 PWL V405 CMK KJFK
					break;
				case "LAX": // BOS-LAX // Updated 02-12-2026
					result += "<!-- Updated 02-12-2026 P -->";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 JHW J554 GIJ JOT MZV WELKY Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 HOCKE Q935 MONEE DABJU J68 BAE J16 MCW J148 ONL CHUWY Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ J78 FAM J98 SGF PER MMB FTI J244 ZUN DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>North via CYOW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY OVORA GABOV HML OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>"; // CDR 2Y
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 CSN FANPO Q40 ALEAN Q66 LITTR BYP ABI J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBOS HYLND7 HYLND NOVON KAPUX ROTMA COLDD EXHOS SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\"; readonly>"; // CDR 1R
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAN AGLIN WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON AGLIN GFK HIDEL KENPE IDA TCH FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN AGLIN WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON BURWA AGLIN GFK HIDEL KENPE IDA TCH FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN AGLIN WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY AGLIN GFK HIDEL KENPE IDA TCH FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN CHICA WEST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY UBTIX ULAMO CHICA GABOV HML OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN CHICA WEST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY UBTIX ULAMO CHICA AGLIN WILTN SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN CHICA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND PBERG BOSAM OLASI PEKVO ULAMO CHICA GABOV HML OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN KENPA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE KENPA CESNA ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN KENPA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KENPA CESNA ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SIKBO KENPA CESNA ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN KENPA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY RADEN KENPA CESNA ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN KENPA WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE KENPA CESNA EXHOS SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN KENPA WEST 6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KENPA CESNA EXHOS SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN NOSIK WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE NOSIK ZOHAN LAAKE ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN NOSIK WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SIKBO NOSIK ZOHAN LAAKE ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN NOSIK WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KENLU NOSIK ZOHAN LAAKE ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN NOSIK WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY LETAK NOSIK ZOHAN LAAKE ONL EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN OVORA WEST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON BURWA OVORA GABOV HML OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN OVORA WEST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY OVORA GABOV HML OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN ROTMA WEST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KAPUX ROTMA COLDD EXHOS SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN ROTMA WEST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY LETAK ROTMA COLDD EXHOS SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN ROTMA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KAPUX ROTMA COLDD FAR MOTLY EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN ROTMA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY LETAK ROTMA COLDD FAR MOTLY EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE Q917 SSM APUNY OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SSM APUNY OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON BURWA SSM APUNY OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 4<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY SSM APUNY OGSIQ SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE Q917 SSM APUNY TTAIL MOTLY EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SSM APUNY TTAIL MOTLY EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 7<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON BURWA SSM APUNY TTAIL MOTLY EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN SSM WEST 8<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON BURWA SSM APUNY TTAIL MOTLY EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN STNRD WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY UBTIX ULAMO STNRD COLDD EXHOS SWTHN DNW FFU J9 MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>CAN STNRD WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY UBTIX ULAMO STNRD COLDD FAR MOTLY EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>FAM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ J78 FAM SGF TOTOE CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>ONL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ WOZEE Q935 HOCKE GRB GEP ONL J148 CYS EKR HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>ROCKIES S 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ Q68 RAMRD ARG TUL MMB FTI J8 GUP J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					break;
				case "LGA": // BOS-LGA // Updated 10-31-2025
					result += "<!-- Updated 10-31-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS PATSS7 PATSS NELIE VALRE HAARP4 KLGA\" readonly>"; // CDR PJ
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM ALB HAARP4 KLGA\" readonly>"; // CDR MH
					// FOS ROUTE: KBOS SSOXS7 SSOXS BUZRD SEY HTO DPK KLGA
					result += "<br/>SERBOS 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BOSOX T303 MAD EEGOR PRENO KLGA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBOS HYLND7 HYLND CAM ALB HAARP4 KLGA\"; readonly>"; // CDR MH
					break;
				case "MDT": // BOS-MDT // Updated 10-31-2025
					result += "<!-- Updated 10-31-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS REVSS6 REVSS CTR DNY LAAYK T295 DUMMR T299 HWANG KMDT\" readonly>"; // CDR PJ
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS SAX KMDT\" readonly>";
					break;
				case "MIA": // BOS-MIA // Updated 10-31-2025
					result += "<!-- Updated 10-31-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE HEADI Q97 KALDA Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR PJ
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE HEADI Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR PL
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 CSN FANPO Q40 MAULS FEEDS THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 42
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 SPDEY Y488 STERN Y493 JENKS HOAGG BNFSH3 KMIA\" readonly>"; // CDR DW
					result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q480 AIR HVQ Q147 BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 81
					result += "<br/><br/>ATLANTIC S1: <input style=\"width:75%\" value=\"KBOS BRUWN7 BRUWN ACK OHRYN AZEZU CROAK METZZ OOONN WHOOS WEAKK JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>ATLANTIC S 2: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 EMJAY CORNE JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>VACAPES S 2: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 EMJAY CORNE ECG JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>NE TO FL VIA J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 MOL FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 CSN FANPO Q40 MAULS FEEDS THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA J48 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 CSN FANPO Q40 ALEAN VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE HEADI Q97 SAWED GUILD Q409 ISUZO BULZI NICKI BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q480 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q480 AIR HVQ Q147 BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q480 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q480 AIR HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS PATSS7 PATSS NELIE Q75 GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS PATSS7 PATSS NELIE Q75 TEEEM BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q97 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE HEADI Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>ZBW TO FL VIA Q29 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 WWSHR APE Q149 BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>ZBW TO FL VIA Q29 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 WWSHR APE Q149 BURGG ALLMA BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // BOS-ORD // Updated 07-12-2025
					result += "<!-- Updated 07-12-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 FNT WYNDE3 KORD\" readonly>";
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q480 AIR J80 EMPTY J149 FWA WATSN4 KORD\" readonly>"; // CDR A8
					result += "<br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON YEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR 02
					// result += "<br/><br/>ORD EAST 3: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q480 CANDR RAV Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/><br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SIKBO KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY RADEN KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>LAKE ERIE WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS LOGAN4 BURDY PUT HNK J49 PSB J60 DJB KORD\" readonly>";
					break;
				case "PHL": // BOS-PHL // Updated 12-11-2026
					result += "<!-- Updated 12-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS SSOXS7 SSOXS Q167 RIFLE Q439 BRIGS JIIMS4 KPHL\" readonly>"; // CDR PJ
					result += "<br/><br/>TEC Rte: <input style=\"width:75%\" value=\"KBOS PVD GON T320 BRIGS ACY V184 OOD KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBOS DNY SPUDS7 KPHL\" readonly>";
					break;
				case "PHX": // BOS-PHX // Updated 11-10-2026
					result += "<!-- Updated 11-10-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 11-10-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 KLYNE ROD VHP J110 STL Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 JHW J554 GIJ JOT MZV J18 GCK CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ J78 FAM J98 SGF PER MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>"; // CDR A6
					result += "<br/><br/>North via LNK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ Q29 JHW J554 GIJ JOT J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 CSN FANPO Q40 ALEAN Q66 LITTR BYP ABI J4 EWM DRRVR PINNG1 KPHX\" readonly>"; // Based on CDR A4
					/*
					result += "<br/><br/>ABI: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND SYR GOATR WOZEE Q935 HOCKE GRB GEP ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>BUM: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 COLNS Q176 KENTO POAKE ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>ELP: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q448 PTW J48 CSN FANPO Q40 NIOLA MCB LCH IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>FAM: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ J78 FAM J98 SGF PER MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>GTH 1: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ Q68 LITTR TXK BYP UKW GTH TXO J72 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>LEV WEST: <input style=\"width:75%\" value=\"KBOS PATSS7 PATSS NELIE Q75 GVE LYH COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>LNK: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q480 CANDR J60 LNK HLC ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>MCW WEST: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 FNT J36 BAE MCW ONL PUB ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>ONL: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE Q935 HOCKE GRB GEP ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>PNH 1: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND SYR GOATR WOZEE Q935 HOCKE GRB GEP ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>STL: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q480 AIR J110 STL BUM ICT TOTOE FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					*/
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/>Non RNAV SID/STAR: <input style=\"width:75%\" value=\"KBOS HYLND CAM Q822 FNT J36 BAE MCW ONL PUB ALS GUP BUNTR3 KPHX\" readonly>";
					// result += "<br/>Full Non RNAV: <input style=\"width:75%\" value=\"KBOS HNK J217 ETG EWC J64 BDF J26 ICT LBL FTI J244 ZUN BUNTR3 KPHX\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAN KENPA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE KENPA CESNA ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN KENPA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KENPA CESNA ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SIKBO KENPA CESNA ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN KENPA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY RADEN KENPA CESNA ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN KENPA WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE KENPA CESNA EXHOS STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN KENPA WEST 6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KENPA CESNA EXHOS STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN NOSIK WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE NOSIK ZOHAN LAAKE ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN NOSIK WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SIKBO NOSIK ZOHAN LAAKE ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN NOSIK WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KENLU NOSIK ZOHAN LAAKE ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN NOSIK WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY LETAK NOSIK ZOHAN LAAKE ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN ROTMA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KAPUX ROTMA COLDD EXHOS STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN ROTMA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY LETAK ROTMA COLDD EXHOS STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN ROTMA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON KAPUX ROTMA COLDD FAR MOTLY ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN ROTMA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY LETAK ROTMA COLDD FAR MOTLY ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE Q917 SSM APUNY OGSIQ STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SSM APUNY OGSIQ STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON BURWA SSM APUNY OGSIQ STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY SSM APUNY OGSIQ STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND HANAA Q816 GOATR WOZEE Q917 SSM APUNY TTAIL MOTLY ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON SSM APUNY TTAIL MOTLY ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 7<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND NOVON BURWA SSM APUNY TTAIL MOTLY ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN SSM WEST 8<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY SSM APUNY TTAIL MOTLY ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>CAN STNRD WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY UBTIX ULAMO STNRD COLDD EXHOS STORZ DNW FFU BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>CAN STNRD WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND BUGSY POLTY UBTIX ULAMO STNRD COLDD FAR MOTLY ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>FAM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ J78 FAM J98 SGF PER MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>ONL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM Q822 GONZZ WOZEE Q935 HOCKE GRB GEP ONL LBF ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>ROCKIES S 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBOS BLZZR6 BLZZR BAF Q406 BWZ J6 HVQ Q68 RAMRD ARG FSM IRW PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					break;
				case "ROC": // BOS-ROC // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS HYLND7 HYLND CAM SYR KROC\" readonly>";
					result += "<br/><br/>TEC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS GLYDE T458 CTR V146 ALB T608 ROC KROC\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS MHT CAM SYR KROC\" readonly>";
					break;
				case "SYR": // BOS-SYR // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS HYLND7 HYLND MANCH T316 LAMMS KSYR\" readonly>";
					result += "<br/><br/>TEC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBOS MANCH T316 LAMMS KSYR\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBOS MHT CAM SYR KSYR\" readonly>";
					break;
			}
		break; // End of BOS

		case "BRO":
			switch(arvl) {
				case "DFW": // BRO-DFW // Updated 06-24-2026
					result += "<!-- Updated 06-24-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBRO CRP SAT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"BRO CRP PSX TNV STUFT BEREE3 DFW\" readonly>";
					break;
			}
		break; // end of BRO

// BTR skipped

		case "BTV":
			switch(arvl) {
				case "CLT": // BTV-CLT // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBTV DENYU ALB BIZEX Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PJ
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV GONZZ Q29 JHW FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 29
					result += "<br/><br/>NE TO ATL CLT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV DENYU ALB HNK J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>ZBW VIA HTO ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV MPV BRATS ORCHA HEADI Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					break;
				case "DCA": // BTV-DCA // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBTV DENYU PONCT BIZEX Q75 MXE CLIPR3 KDCA\" readonly>"; // Based on CDR PJ
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV SYR J59 PSB SKILS5 KDCA\" readonly>"; // CDR Y5
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KBTV SYR J59 PSB SKILS5 KDCA\" readonly>";
					result += "<br/><br/>DC N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV SYR J59 PSB SKILS5 KDCA\" readonly>";
					result += "<br/>DC N 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV MPV BRATS ORCHA Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>ZBW CZU TO ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV PUPPY MEMMS PSB SKILS5 KDCA\" readonly>";
					break;
				case "ORD": // BTV-ORD // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBTV GONZZ Q822 FNT WYNDE3 KORD\" readonly>"; // CDR 22
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAN KENPA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV GOATR WOZEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV NOVON KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV NOVON SIKBO KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV BUGSY RADEN KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV GOATR WOZEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV GOATR WOZEE NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>LAKE ERIE WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV DENYU ALB J6 JEFFF Q480 CANDR RAV Q62 WATSN WATSN4 KORD\" readonly>";
					break;
				case "PHL": // BTV-PHL // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL240):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBTV DENYU ALB DNY SPUDS7 KPHL\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBTV MPV BRATS ORCHA RIFLE Q439 BRIGS JIIMS4 KPHL\" readonly>"; // CDR 39
					break;
			}
		break; // End of BTV

		case "BUF":
			switch(arvl) {
				case "CLT": // BUF-CLT // Updated 03-11-2026
					result += "<!-- Updated 03-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF JHW FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR P1
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF BUF JST ESL MOL AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF JHW DJB ROD J43 FLM SKYWA FILPZ7 KCLT\" readonly>"; // CDR W1
					result += "<br/><br/>CLT NO PARQR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF JHW DJB ROD J43 FLM SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF JHW EWC AIR HNN SPAYD SOT LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // BUF-DCA // Updated 11-01-2025
					result += "<!-- Updated 11-01-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF VAIRS PSB SKILS5 KDCA\" readonly>"; // CDR P1
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF ROC GOATR PONCT BIZEX Q75 MXE CLIPR3 KDCA\" readonly>"; // CDR E1
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF JHW EWC AIR BUCKO FRDMM7 KDCA\" readonly>"; // CDR S1
					result += "<br/>DC NORTH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF JHW CXR AIR J34 BUCKO FRDMM7 KDCA\" readonly>";
					break;
				case "DFW": // BUF-DFW // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF DJB ROD PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUF JHW J554 GIJ RBS J19 STL FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUF JHW EWC AIR HNN SPAYD VXV GQO SQS YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>NW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF JHW J554 GIJ J146 JOT J26 ICT HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBUF JHW ROD PXV LIT FINGR9 KDFW\" readonly>";
					break;
				case "LGA": // BUF-LGA // Updated 08-10-2026
					result += "<!-- Updated 08-10-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF GEE AUDIL RAHKS VADDR1 KLGA\" readonly>"; // CDR P1
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF JHW ETG MIP4 KLGA\" readonly>";
					break;
				case "MIA": // BUF-MIA // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF JHW RICCS Q103 SLOJO EFFAY Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUF JHW FOXEE Q145 HVQ J85 SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF SFK J220 MICAH J61 EMI Q119 SCOOB EARZZ SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/>West/FROGZ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUF JHW EWC AIR HNN Q67 SMTTH THRSR HONID FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // BUF-ORD // Updated 08-10-2026
					result += "<!-- Updated 08-10-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF DAVVK FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF WOZEE NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR N2
					result += "<br/><b>If you file above route, verify ok on max land wgt for KBUF NOSIK ZOHAN OBSTR WYNDE3 KORD<\/b>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUF JHW DJB WEEVR Q62 WATSN WATSN4 KORD\" readonly>"; // CDR S1
					result += "<br/><br/>LAKE ERIE WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUF DAVVK FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					break;
/* FOS ROUTES:
KBUF BIMRO T608 HOCKE PAPPI KORD
KBUF NOSIK ZOHAN OBSTR WYNDE3 KORD
*/
				case "PHL": // BUF-PHL // Updated 11-01-2025
					result += "<!-- Updated 11-01-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUF BFD PSB BOJID4 KPHL\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUF CFB SPUDS7 KPHL\" readonly>"; // CDR E1
					break;
			}
		break; // End of BUF

		case "BUR":
			switch(arvl) {
				case "DFW": // BUR-DFW // Updated 09-06-2026
					result += "<!-- Updated 09-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUR SLAPP2 HEC EED DRK SJN J74 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 HEC J64 TBC J76 FTI J58 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North via RSK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 LAS TBC J64 RSK CIM PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b>For ZAB Avoid: ...RSK J110 GCK END IBAKE VKTRY2 KDFW<\/b>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BGTOE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 BLH J169 TFD J50 ELP FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW BOOVE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 HEC EED DRK SJN J74 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW VKTRY<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 BLH TFD J50 ELP J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					result += "<br/>MOJAVE EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR VNY3 PMD PDZ JLI IPL J2 GBN J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "PHX": // BUR-PHX // Updated 09-06-2026
					result += "<!-- Updated 09-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBUR SLAPP2 HEC PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 LAS PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					// result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KBUR VNY3 PMD PDZ JLI IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>MOJAVE EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR SLAPP2 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBUR VNY3 PMD PDZ JLI IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of BUR

		case "BWI":
			switch(arvl) {
				case "CLT": // BWI-CLT // Updated 12-06-2026
					result += "<!-- Updated 12-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBWI TERPZ8 GLANC AIROW CHSLY9 KCLT\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR 40
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q80 WISTA LNDIZ PARQR7 KCLT\" readonly>"; // CDR 60
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI DUKPN1 DONIL SIE B24 LYNUS SILLY HOBOH Y488 STERN Y493 TUBBS DIZNY Y436 PITRW STOCR7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO CHSLY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/>NE TO ATL CLT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q68 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 63
					result += "<br/>NO Q75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR 41
					result += "<br/>NO Q75 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q68 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 63
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KBWI CSN LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DFW": // BWI-DFW // Updated 05-26-2026
					result += "<!-- Updated 05-26-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q80 FAREV RAMRD Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 00
					
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 GLANC COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR 50
					result += "<br/><br/>North via RBS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI LINSE2 MCRAY Q178 DJB CPONE RBS STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR 18
					result += "<br/>South/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 GLANC COLZI Q52 CHOPZ MGM KH09M MCB AEX PNUTS BEREE3 KDFW\" readonly>"; // Based on CDR 50
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBWI CSN J8 HVQ J78 PXV J131 LIT FINGR9 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW EAST 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 GLANC COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 1 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 GLANC COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q80 ENGRA BNA SQS AEX DAS IAH CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q80 ENGRA BNA SQS AEX DAS IAH CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW SEEVR 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q80 ENGRA BNA SQS YUYUN WHINY4 KDFW\" readonly>";
					break;
				case "MIA": // BWI-MIA // Updated 12-20-2025
					result += "<!-- Updated 12-20-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB EARZZ SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB PAACK Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 MAULS Q40 FEEDS THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 52
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB EDDYS ECG AR8 OXANA ROBBB Y493 JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>West via VXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q68 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 62
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBWI OTT HUBBS J55 RDU FLO CHS SAV CRG OMN KMIA\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>MIA VIA MOGAE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB PAACK Q97 EBAYY MOGAE BNFSH3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 MAULS Q40 FEEDS THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA J48 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 MAULS Q40 ALEAN VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q68 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB GUILD Q409 ISUZO BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 RRSIN GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI TERPZ8 RRSIN GSO Q75 TEEEM BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // BWI-ORD // Updated 11-01-2025
					result += "<!-- Updated 11-01-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBWI FOXHL1 RAMAY Q72 HACKS J149 ROD WATSN4 KORD\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI LINSE2 JERES J211 JST GRACE ALEEE Q62 WATSN WATSN4 KORD\" readonly>"; // CDR 11
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI FOXHL1 OTTTO Q176 HNN FLM HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR C2
					result += "<br/>North via FNT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI LINSE2 MCRAY Q178 LEPEW RRONS KAYYS WYNDE3 KORD\" readonly>"; // CDR C4
					result += "<br/>South via RDU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KBWI CONLE5 SCOOB COUPN RDU SHPRD DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR 32
/* FOS ROUTES:
KBWI MRB V44 MGW V144 FWA WATSN4 KORD
KBWI EMI HAR ETG ERI FNT WYNDE3 KORD
KBWI FOXHL1 RAMAY EKN HNN IIU ENL STL TRTLL6 KORD
*/
					break;
			}
		break; // End of BWI

		case "BZN":
			switch(arvl) {
				case "CLT": // BZN-CLT // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBZN BOBKT5 BIL J151 STL ENL PXV SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBZN BOBKT5 BIL J34 BAE GIJ MIE FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBZN BOBKT5 BOY MBW Q148 BVO RZC ARG J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North via CLE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBZN BOBKT5 BIL J34 DJB J85 HVQ LNDIZ PARQR7 KCLT\" readonly>";
					break;
				case "DFW": // BZN-DFW // Updated 07-14-2025
					result += "<!-- Updated07-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBZN BOBKT5 BOY CKW PUB EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBZN BOBKT5 BIL RAP HYS IRW IBAKE VKTRY2 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBZN BGSKY2 DBS J9 FFU HVE RSK J58 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b>For Southwest Arrival: ...RSK J15 CME BGS GEEKY BOOVE7 KDFW<\/b>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBZN SUBKY BIL J13 CYS J17 PNH UKW8 KDFW\" readonly>";
					break;
				case "ORD": // BZN-ORD // Updated 06-21-2026
					result += "<!-- Updated 06-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KBZN BOBKT5 BIL J34 DPR UFFDA Q156 HSTIN ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><b>Q156 includes ZZIPR but //..Q156 ZZIPR// triggers mandatory route violation<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBZN BOBKT5 BIL MLS DIK J36 FAR J140 DLH SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KBZN BOBKT5 BOY JUGIV Q148 CUGGA J80 MCI J26 IRK BENKY6 KORD\" readonly>";
					break;
			}
		break; // End of BZN

		case "CAE":
			switch(arvl) {
				case "CLT": // CAE-CLT // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route (Avg FL120):</b>";
					result += "<br/>Dvsn Recovery: <input style=\"width:75%\" value=\"KCAE CRDET BANKR BANKR5 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCAE OKNEE MLLET6 KCLT\" readonly>";
					// KCAE NOOKS GREAT V37 KCLT
					break;
				case "DCA": // CAE-DCA // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCAE SCAMS ADEPT POLYY RAANE Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>";
					// KCAE NOOKS GREAT V37 KCLT 
					break;
				case "DFW": // CAE-DFW // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCAE JENDO IRQ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCAE JENDO RMG J66 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCAE CAE AMG CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCAE IRQ MCN MGM J20 MHZ MLU YEAGR4 KDFW\" readonly>";
					break;
			}
		break; // End of CAE

// CAK skipped

		case "CHA":
			switch(arvl) {
				case "DFW": // CHA-DFW // Updated 05-25-2026
					result += "<!-- Updated 05-25-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 05-25-2026
					result += "<br/><br/><input style=\"width:75%\" value=\"KCHA MEM LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHA BNA J46 ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHA NIOLA VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHA RESPE Q79 SWAPP KI45O PXV J78 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>South/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHA RMG MGM PAYTN MCB J50 AEX PNUTS BEREE3 KDFW\" readonly>";
				break;
			}
		break; // End of CHA

		case "CHS":
			switch(arvl) {
				case "CLT": // CHS-CLT // Updated 05-11-2026
					result += "<!-- Updated 05-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL220):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCHS SWPFX3 FILLI FLLGG STOCR7 KCLT\" readonly>";
					result += "<br/><b style=\"color:orange\">STOCR Min FL210 at FLLGG<\/b>";
					result += "<br/><br/>MOA Avoidance: <input style=\"width:75%\" value=\"KCHS MLTRE3 JYMSE FLLGG STOCR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHS PLMTO3 CRE JOHAR OGRAE SDAIL CHSLY9 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCHS STUNO1 IRQ BANKR BANKR5 KCLT\" readonly>";
					// result += "<br/><br/>CLT NO STOCR: <input style=\"width:75%\" value=\"KCHS SWPFX3 FILLI RDU SDAIL CHSLY9 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCHS CHS FLO RASLN1 KCLT\" readonly>";
					break;
				case "DCA": // CHS-DCA // Updated 07-14-2025
					result += "<!-- Updated 07-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KCHS SWPFX3 FILLI SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCHS STUNO1 IRQ J99 VXV KONGO Q34 SITTR TRUPS6 KDCA\" readonly>";
					break;
				case "DFW": // CHS-DFW // Updated 07-11-2026
					result += "<!-- Updated 07-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCHS STUNO1 DBN ARNNY Q184 SARKK YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHS STUNO1 IRQ RMG J66 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHS LGRHD3 GIPPL SZW CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					// result += "<br/><br/>DFW WEST: <input style=\"width:75%\" value=\"KCHS LGRHD3 GIPPL SZW CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					// result += "<br/>SEEVR1: <input style=\"width:75%\" value=\"KCHS STUNO1 DBN CEW SJI Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KCHS CHS MCN MGM J20 MHZ YEAGR4 KDFW\" readonly>";
					break;
				case "MIA": // CHS-MIA // Updated 05-11-2026
					result += "<!-- Updated 05-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCHS LGRHD3 GIPPL Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCHS PITRW Y436 EBEAR DUUNK Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHS STUNO1 DBN HONID FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // CHS-ORD // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCHS MLTRE3 VANNC QUIWE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHS SWPFX3 FILLI FLO GSO PSK HVQ ROD J149 FWA WATSN4 KORD\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCHS STUNO1 DBN LGC VUZ J151 STL SHAIN2 KORD\" readonly>";
					break;
				case "PHL": // CHS-PHL // Updated 05-11-2026
					result += "<!-- Updated 05-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KCHS PLMTO3 CRE RAPZZ Q135 RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><b>As of 2025-05-10 Fkeys will flag any route except above as Mandatory Route violation<\/b>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CHS PLMTO3 CRE RAPZZ Q135 RREGG Q117 ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCHS SWPFX3 FILLI FLO RDU BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCHS MLTRE3 JYMSE SLOJO CLAWD Q39 ASERY Q71 PSYKO JST BOJID4 KPHL\" readonly>";
					// result += "<br/>West via IRQ: <input style=\"width:75%\"; value=\"KCHS STUNO1 IRQ SPA LYH GVE PAATS4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KCHS CRE ILM FAK KPHL\" readonly>";
					break;
			}
		break; // End of CHS

		case "CID":
			switch(arvl) {
				case "CLT": // CID-CLT // Updated 07-14-2025
					result += "<!-- Updated 07-14-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-14-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCID GBG AXC LWV MYS SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCID IOW PIA VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCID IOW STL Q19 HITMN TAZZA FILPZ7 KCLT\" readonly>";
					break;
				case "DCA": // CID-DCA // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCID JOT J30 LUISE FRDMM7 KDCA\" readonly>";
					break;
				case "DFW": // CID-DFW // Updated 03-06-2026
					result += "<!-- Updated 03-06-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 03-06-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCID ROEZZ SGF FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCID IOW STL FAM J137 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCID ROEZZ MCI ICT HOFFF VKTRY2 KDFW\" readonly>"; // CDR 2W
					result += "<br/><br/>East/ZKC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCID BDF RBS TILMN J73 PXV SOPIE MEM LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>West via OVR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCID OVR J21 JUDGE ICT IRW IBAKE VKTRY2 KDFW\" readonly>"; // CDR 8W
					result += "<br/><br/>DFW FSM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCID ROEZZ BUM J87 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCID ROEZZ MCI TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCID CID IRK SGF RZC FINGR9 KDFW\" readonly>";
					break;
				case "ORD": // CID-ORD // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCID BENNR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCID IOW BFORD BENKY6 KORD\" readonly>";
					break;
				case "PHX": // CID-PHX // Updated 11-01-2025
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 11-01-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCID IOW CHASY J18 GCK J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCID DSM LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCID IRK J26 PNH J78 ZUN EAGUL6 KPHX\" readonly>";
					break;
			}
		break; // End of CID

		case "CLE":
			switch(arvl) {
				case "CLT": // CLE-CLT // Updated 07-14-2025
					result += "<!-- Updated 07-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE CAVVS5 APE HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE KKIDS1 EWC JST CSN GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR IIU SKYWA FILPZ7 KCLT\" readonly>";
					// result += "<br/><br/>Avoid Buckeye ATCAA: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE VLADY HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO PARQR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR FLM SKYWA FILPZ7 KCLT\" readonly>";
					// result += "<br/>NO FILPZ PARQR: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE VXV THRSR BESTT JONZE8 KCLT\" readonly>";
					break;
				case "DCA": // CLE-DCA // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE KKIDS1 NUSMM BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE PFLYD1 MAAJR PSB SKILS5 KDCA\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE J30 LUISE FRDMM7 KDCA\" readonly>"; // Based on CDR S1
					break;
				case "DFW": // CLE-DFW // Updated 07-14-2025
					result += "<!-- Updated 07-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR PXV LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SNNOH VHP J110 STL J8 SGF J98 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE Q149 SPAYD TAFTT Q67 SMTTH GQO SQS YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North via JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE GTLKE5 BAGEL JOT J26 MMB HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/>DFW BEREE S: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR VHP J110 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>DFW EAST 1+2: <input style=\"width:75%\" value=\"KCLE GTLKE5 BAGEL JOT MZV IRK MCI ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW WEST: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR PXV ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>DFW BEREE:<input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR VHP J110 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>DFW SEEVR 1+2+3: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR VHP STL BUM ICT HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/>DFW SEEVR 1 S: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR VHP STL BUM ICT HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/>DFW SEEVR 2: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR VHP STL BUM ICT IFI HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/>DFW SEEVR 3: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR VHP STL BUM TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE MFD VHP J24 STL J8 SGF RZC FSM FINGR9 KDFW\" readonly>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE DJB HUDDZ AMRST GSH J60 JOT J26 IRK J87 TUL FINGR9 KDFW\" readonly>";
					break;
				case "JFK": // CLE-JFK // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE PFLYD1 JASEE HOXIE Q476 WLKES PUCKY1 KJFK\" readonly>";
					// FOS ROUTE: KCLE CXR ZORBO J584 FQM LVZ LENDY8 KJFK == NON RNAV
					break;
				case "LGA": // CLE-LGA // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE PFLYD1 MAAJR ETG MIP4 KLGA\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE PFLYD1 JASEE JHW GEE HANKK RKA HAARP4 KLGA\" readonly>"; // CDR P2
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE CXR J146 ETG MIP4 KLGA\" readonly>";
					break;
				case "MIA": // CLE-MIA // Updated 01-11-2026
					result += "<!-- Updated 01-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE CAVVS5 APE Q149 BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE JONEN KTRYN VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE KKIDS1 EWC EMNEM Q103 SLOJO EFFAY Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West via BNA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE ZAAPA6 SINKR IIU BNA J73 LGC HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE KKIDS1 EWC JST PYTON Q129 YERBA SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					break;
					break;
				case "ORD": // CLE-ORD // Updated 07-14-2025
					result += "<!-- Updated 07-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE GTLKE5 DAIFE WATSN WATSN4 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE PFLYD1 PATRC RRONS Q436 KAYYS WYNDE3 KORD\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE ROD WATSN4 KORD\" readonly>"; // CDR S1
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE GSH BEARZ KORD\" readonly>";
					break;
				case "PHL": // CLE-PHL // Updated 08-25-2025
					result += "<!-- Updated 08-25-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE KKIDS1 EWC JST BOJID4 KPHL\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE PFLYD1 MAAJR PSB ETX SPUDS KPHL\" readonly>"; // CDR E2
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCLE KKIDS1 NUSMM MAULS Q34 GVE PAATS4 KPHL\" readonly>"; // CDR S2
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE ACO PSB BOJID4 KPHL\" readonly>";
					break;
				case "PHX": // CLE-PHX // Updated 07-14-2025
					result += "<!-- Updated 07-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCLE ZAAPA6 SNNOH VHP J24 STL BUM ICT TOTOE FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE GTLKE5 YABRO IOW PWE HLC PUB ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE FLM PXV J78 TUL J98 IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via ONL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE GTLKE5 ALPHE PMM BAE MCW ONL PUB RSK INW EAGUL6 KPHX\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCLE CAVVS5 APE YOCKY BNA MEM TXK J42 FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
					break;
			}
		break; // End of CLE

		case "CLT":
			result = clt_departures(arvl, tail, ac_type, result);
		break;

		case "CMH":
			switch(arvl) {
				case "CLT": // CMH-CLT // Updated 07-01-2026
					result += "<!-- Updated 07-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH POBSE OHIOS LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN CVG SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCMH OWEBO HLG JST CSN GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><b style=\"color:orange\">ZID will send you to the SW corner before they send you through ZDC<\/b>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KCMH POBSE OHIOS HMV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // CMH-DCA // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH OWEBO AIR BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCMH POBSE OHIOS HVQ TRUPS6 KDCA\" readonly>";
					break;
				case "DFW": // CMH-DFW // Updated 12-06-2026
					result += "<!-- Updated 12-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH PKACZ TARRY PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\">As of 03-19-2026 the pref route red bricks unless route restrictions are turned off in adv settings<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN VHP J110 STL FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><b>NW Arvl:<\/b> .. <input style=\"width:20em\" value=\"STL J8 SGF J98 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY FLM BNA SQS YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North via ICT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN VHP J80 MCI ICT HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KCMH PKACZ TARRY PXV J131 LIT WILBR1 KDFW\" readonly>";
					break;
				case "JFK": // CMH-JFK // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH RDBUV NOWZU DJB JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH POBSE OHIOS SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH AIR PSB LVZ LENDY8 KJFK\" readonly>";
					break;
				case "LAX": // CMH-LAX // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 04-13-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KCMH PKACZ TARRY DQN VHP J80 MCI J24 SLN J102 ALS J44 RSK JASSE Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY FWA JOT J60 DVV ZAKRY Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY PXV ARG FSM IRW J78 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>North via ONL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY FWA JOT FOD ONL CHUWY Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>South via ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY PXV J131 LIT BYP ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><b>If Jackal sua active:  ..  EWM J4 SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KCMH PKACZ TARRY VHP J80 MCI J24 SLN J102 ALS J44 RSK J64 TBC J236 EED TNP BASET5 KLAX\" readonly>";
					break;
				case "LGA": // CMH-LGA // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH RDBUV CXR J146 MIP MIP4 KLGA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH RDBUV WWSHR Q82 MEMMS RKA HAARP4 KLGA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH POBSE OHIOS SITTR Q34 GVE PROUD2 KLGA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/>: <input style=\"width:75%\" value=\"KCMH POBSE EKN CSN DCA ENO VCN CYN KLGA\" readonly>";
					break;
				case "MIA": // CMH-MIA // Updated 11-01-2025
					// result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCMH POSBE OHIOS SPAYD J83 SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><b>Pref rte is .. OHIOS HVQ Q147 BURGG QUIWE..<\/b>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCMH OWEBO AIR EMNEM Q103 SLOJO EFFAY Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH POBSE OHIOS VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>West via BNA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH TARRY CREEP Q139 MGMRY ACORI BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // CMH-ORD // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH PKACZ TARRY FWA WATSN4 KORD\" readonly>";
					break;
				case "PHL": // CMH-PHL // Updated 06-11-2026
					result += "<!-- Updated 06-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH OWEBO HLG JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH RDBUV NOWZU DORET Q82 VIEEW Q818 CFB SPUDS7 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH HVQ SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH HLG PSB BUNTS3 KPHL\" readonly>";
					break;
				case "PHX": // CMH-PHX // Updated 07-26-2025
					result += "<!-- Updated 07-26-2025 -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-26-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN VHP J110 BUM Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY IIU ARG IRW J6 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN JOT J60 LNK J146 GLD ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN VHP J110 STL J8 SGF J98 IRW J6 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>SPI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN VHP J80 MCI J24 SLN J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCMH PKACZ TARRY FLM RAMRD Q68 LITTR TXK J42 ABI J4 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCMH PKACZ TARRY DQN VHP STL CNU MMB TCC J78 ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of CMH

		case "COS":
			switch(arvl) {
				case "DFW": // COS-DFW // Updated 03-06-2026
					result += "<!-- Updated 03-06-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-06-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCOS BRESH EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCOS BRK GCK PER HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KCOS BRESH TBE TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCOS PUB TBE J17 PNH UKW8 KDFW\" readonly>";
					break;
				case "ORD": // COS-ORD // Updated 11-01-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCOS BRK JEWLS OATHE J24 HYS IRK SHAIN2 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCOS FQF J10 LBF OBH FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCOS PUB J28 GCK J110 FRACA J26 IRK BENKY6 KORD\" readonly>";
					// FOS ROUTE: KCOS BRK GLD PWE IRK BENKY6 KORD
					break;
			}
		break; // End of COS

		case "CRP":
			switch(arvl) {
				case "DFW": // CRP-DFW // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KCRP ATHIS CARTI T499 SAT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>East: <input style=\"width:75%\"; value=\"KCRP WORRY V13 PSX TNV STUFT BEREE3 KDFW\" readonly>";
					break;
			}
		break; // End of CRP

		case "CVG":
			switch(arvl) {
				case "CLT": // CVG-CLT // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG KENLN6 SHIPR TAFTT PARQR7 KCLT\" readonly>"; // CDR KN
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCVG GIPLE7 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR GP
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG KENLN6 SHIPR TAFTT PARQR7 KCLT\" readonly>"; // CDR KN
					result += "<br/><br/>SW Arr<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG CHCLL6 RAMRD HITMN Q19 TOJXE RMG BESTT JONZE8 KCLT\" readonly>"; // Based on CDR CH
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input class=\"cdr_input\" style=\"width:75%\" value=\"KCVG IIU VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // CVG-DCA // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG GIPLE7 HVQ TRUPS6 KDCA\" readonly>"; // CDR GP
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG BNGLE5 RIKLE APE AIR J34 BUCKO FRDMM7 KDCA\" readonly>"; // CDR BN
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCVG KENLN6 SHIPR SITTR TRUPS6 KDCA\" readonly>"; // CDR KN
					break;
				case "DFW": // CVG-DFW // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG CHCLL6 BUSYY PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR CH
					result += "<br/><b>Usually sent DCT LIT just after departure<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG LOVEY8 HELIS STL J8 SGF FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><b>For NE Arvl: ..HELIS BUM PER HOFFF VKTRY2 KDFW<\/b>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG CHCLL6 RAMRD SQS YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/>Pref: <input style=\"width:75%\" value=\"KCVG IIU PXV J131 LIT FINGR9 KDFW\" readonly>";
					result += "<br/>NE Arr: <input style=\"width:75%\" value=\"KCVG IIU PXV J78 TUL UKW8 KDFW\" readonly>";
					break;
				case "JFK": // CVG-JFK // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG BNGLE5 WWSHR JHW Q476 WLKES PUCKY1 KJFK\" readonly>"; // CDR BN
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG KENLN6 SHIPR SITTR Q108 SIE CAMRN5 KJFK\" readonly>"; // CDR KN
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KCVG PSB FJC J146 KJFK\"; readonly>";
					break;
				case "MIA": // CVG-MIA // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG SILKS6 TRFWA WINNA NOTWO HONID FROGZ5 KMIA\" readonly>"; // CDR SK
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCVG GIPLE7 HVQ Q147 BURGG ALLMA BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>"; // CDR GP
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCVG CHCLL6 RAMRD HITMN Q139 MGMRY ACORI FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // CVG-ORD // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG JBNCH6 SNKPT BONNT VEECK5 KORD\" readonly>"; // CDR JB
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCVG CHCLL6 BUSYY IMPEL J8 STL TRTLL6 KORD\" readonly>"; // CDR CH
					break;
				case "PHL": // CVG-PHL // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG ROCKT4 AHTIY JST BOJID4 KPHL\" readonly>"; // CDR RK
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG BNGLE5 RIKLE APE JST BOJID4 KPHL\" readonly>"; // CDR PR
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG GIPLE7 SITTR ASBUR Q34 GVE PAATS4 KPHL\" readonly>"; // CDR GP
					result += "<br/><br/>North via DJB<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG BNGLE5 RIKLE DJB J60 PSB BOJID4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KCVG RIKLE APE JST BOJID4 KPHL\"; readonly>"; // CDR PR
					break;
				case "PHX": // CVG-PHX // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 05-07-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KCVG LOVEY8 HELIS STL Q176 CIM ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG JBNCH6 BARKS JOT J60 LNK J146 GLD ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KCVG CHCLL6 RAMRD ARG FSM IRW J6 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KCVG CHCLL6 RAMRD Q68 LITTR TXK J42 FUZ J66 EWM PINNG PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KCVG CVG7 IIU PXV FAM J78 ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of CVG

		case "DAB":
			switch(arvl) {
				case "CLT": // DAB-CLT // Updated 03-22-2026
					result += "<!-- Updated 03-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDAB ROYES7 CRG VIYAP CHECR STOCR7 KCLT\" readonly>";
					// result += "<br/><br/>West: <input style=\"width:75%\"; value=\"KDAB ROYES7 CRG SHRKS Q77 WIGVO PONZE BANKR8 KCLT\" readonly>";
					break;
				case "DFW": // DAB-DFW // Updated 03-17-2025
					result += "<!-- Updated 03-17-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDAB ROYES7 CRG CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDAB ROYES7 CRG ALLMA MGM J20 MHZ YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDAB ROYES7 CRG CABLO DEFUN J2 CEW SJI Q56 HRV KCEEE TKNIQ IAH CRIED BEREE3 KDFW\" readonly>";
					break;
				case "MIA": // DAB-MIA // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDAB SMYRA T208 MALET DDANY CSTAL3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDAB MLB ANNEY4 KMIA\" readonly>";
					break;
			}
		break; // End of DAB

		case "DAY":
			switch(arvl) {
				case "CLT": // DAY-CLT // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDAY TRIVO CVG FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDAY TRIVO CVG SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDAY EMPTY J149 GEFFS MAULS AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><b style=\"color:orange\">ZID will send you to the SW corner before they send you through ZDC<\/b>";
					break;
				case "DFW": // DAY-DFW // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDAY TRIVO PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North: <input style=\"width:75%\"; value=\"KDAY WAMBO VHP J24 STL J8 SGF RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDAY FLM RAMRD Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					break;
				case "DCA": // DAY-DCA // Updated 11-07-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDAY WIPOT FLYIR APE J30 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDAY ROD MFD YTOWN PSB SKILS5 KDCA\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDAY TRIVO CVG FLM J24 HVQ TRUPS6 KDCA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDAY ROD MFD YTOWN PSB SKILS5 KDCA\" readonly>";
					break;
				case "ORD": // DAY-ORD // Updated 11-07-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDAY FWA WATSN4 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "PHL": // DAY-PHL // Updated 11-07-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDAY WIPOT FLYIR APE JST BOJID4 KPHL\" readonly>";
					break;
			}
		break; // End of DAY

		case "DCA":
			switch(arvl) {
				case "ALB": // DCA-ALB // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SOOKI5 SWANN BROSS Q419 RBV Q22 LLUND TRUDE V487 CANAN KALB\" readonly>"; // CDR 00
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO CFB RKA KALB\" readonly>"; // CDR 46
					result += "<br/><br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW ITH KALB\" readonly>";
					// FOS Non RNAV Rte: KDCA SWANN BROSS J42 RBV LGA TRUDE V487 CANAN KALB
					break;
				case "ATL": // DCA-ATL // Updated 12-11-2025
					result += "<!-- Updated 12-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK OZZZI2 KATL\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN BEETN JIMAR EYOBI CEELY Q172 YUTEE SKWKR JJEDI4 KATL\" readonly>"; // CDR 40
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA HLRRY ONDRE1 KATL\" readonly>"; // CDR 60
					break;
				case "AVL": // DCA-AVL // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 FEEDS SUG KAVL\" readonly>"; // CDR 00
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA NEALS SUG KAVL\" readonly>"; // CDR 60
					break;
				case "BDL": // DCA-BDL // Updated 11-08-2025
					result += "<!-- Updated 11-08-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SOOKI5 SWANN BROSS Q419 DPK DPK3 KBDL\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD DONIL DIDIO JODOE GGRNT JRIZZ DPK DPK3 KBDL\" readonly>"; // CDR BM
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q227 KONJE J190 RKA SWEDE CANAN STELA1 KBDL\" readonly>"; // CDR 10
					result += "<br/><br/>SOUTH TO ZBW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD DONIL DIDIO JODOE GGRNT JRIZZ DPK DPK3 KBDL\" readonly>";
					result += "<br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW ITH RKA SWEDE CANAN STELA1 KBDL\" readonly>";
					result += "<br/>ZBW MICAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q227 KONJE J190 RKA SWEDE CANAN STELA1 KBDL\" readonly>";
					break;
				case "BGR": // DCA-BGR // Updated 03-07-2026
					result += "<!-- Updated 03-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SOOKI6 SWANN BROSS Q419 RBV Q22 FOXWD BOS KBGR\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD DONIL DIDIO JODOE HEADI CCC FOXWD BOS KBGR\" readonly>"; // CDR 20
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW ITH ALB J49 BGR KBGR\" readonly>"; // CDR 11
					result += "<br/><br/>ZBW MICAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO J49 BGR KBGR\" readonly>";
					break;
				case "BNA": // DCA-BNA // Updated 11-08-2025
					result += "<!-- Updated 11-08-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 DEWAK CUTRR PASLY5 KBNA\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 CREEP MOSEY LOONE RYYMN4 KBNA\" readonly>"; // CDR 52
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN RDU SHPRD EDDDY SWFFT3 KBNA\" readonly>"; // CDR 32
					result += "<br/><br/>NO J6 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 CREEP MOSEY LOONE RYYMN4 KBNA\" readonly>";
					break;
				case "BOS": // DCA-BOS // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250-FL310):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SOOKI6 SWANN BROSS Q419 JFK ROBUC3 KBOS\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD DONIL DIDIO JODOE HEADI RIFLE OOSHN5 KBOS\" readonly>"; // CDR 2A
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO J49 HNK PONCT JFUND2 KBOS\" readonly>"; // CDR 10
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA OTT SIE CYN JFK HTO ORW7 KBOS\" readonly>";
					result += "<br/><br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW ITH PONCT JFUND2 KBOS\" readonly>";
					result += "<br/>ZBW MICAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO J49 HNK PONCT JFUND2 KBOS\" readonly>";
					break;
				case "BTV": // DCA-BTV // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SOOKI6 SWANN BROSS Q419 RBV Q22 LLUND BIZEX CAM GRNMT BTV KBTV\" readonly>"; // CDR 00
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO J49 HNK LAGGS BTV KBTV\" readonly>"; // CDR 10
					break;
				case "BUF": // DCA-BUF // Updated 11-08-2025
					result += "<!-- Updated 11-08-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 DLMAR BENEE KBUF\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SOOKI5 SWANN BROSS Q419 RBV Q22 LAURN CFB T458 STUBN BENEE KBUF\" readonly>"; // CDR 20
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 HNN APE DJB DKK KBUF\" readonly>";
					result += "<br/><br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI KBUF\" readonly>";
					break;
				case "CAE": // DCA-CAE // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 SLOJO KCAE\" readonly>"; // CDR 00
					result += "<br/><b>As of 2025-11-09 Pref route is .. GSO KCAE<\/b>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN TYI MRPIT KCAE\" readonly>"; // CDR 40
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA NEALS Q147 BURGG KCAE\" readonly>"; // CDR 60
					break;
				case "CAK": // DCA-CAK // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 JST SOORD ZZIPS1 KCAK\" readonly>"; // CDR 00
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS JPU ZZIPS1 KCAK\" readonly>"; // CDR 65
					// FOS RTE: KDCA EMI J211 JST EWC ACO KCAK
					break;
				case "CHS": // DCA-CHS // Updated 11-13-2026
					result += "<!-- Updated 11-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB DFENC Q109 JOHAR AMYLU AMYLU3 KCHS\" readonly>"; // CDR 00
					// TODO East
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG DEFFN OSPRI7 KCHS\" readonly>"; // CDR 55
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KDCA GVE GSO KCHS\" readonly>";
					break;
				case "CID": // DCA-CID // Updated 11-09-2025
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 11-09-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS J149 ROD GUS BDF KCID\" readonly>";
					break;
				case "CLE": // DCA-CLE // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 JST UPPRR TRYBE4 KCLE\" readonly>"; // CDR 00
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS HVQ JANYS ROLLN2 KCLE\" readonly>"; // CDR 56
					break;
				case "CLT": // DCA-CLT // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL320):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC AIROW CHSLY9 KCLT\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR 40
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA LNDIZ PARQR7 KCLT\" readonly>"; // CDR 60
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD SIE B24 LYNUS SILLY HOBOH Y488 STERN Y493 TUBBS DIZNY Y436 PITRW STOCR7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO CHSLY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/>NO Q75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/>NO Q75 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDCA HAFNR GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "CMH": // DCA-CMH // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS SCRLT3 KCMH\" readonly>"; // CDR 00
					break;
				case "CVG": // DCA-CVG // Updated 01-23-2026
					result += "<!-- Updated 01-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO COLNS GAVNN8 KCVG\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY SAVVI TIGRR4 KCVG\" readonly>"; // CDR 18
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN RDU SHPRD HMV CUBIM JAKIE7 KCVG\" readonly>"; // CDR 32
					break;
				case "DAY": // DCA-DAY // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS APE DANEI3 KDAY\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 JST KODIE APE DANEI3 KDAY\" readonly>"; // CDR 11
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN DOOGE LODLL HICKS FIITZ KDAY\" readonly>"; // CDR 55
					// FOS RTE: KDCA MOL J24 FLM KDAY
					break;
				case "DFW": // DCA-DFW // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR 50
					result += "<br/><br/>North via PXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 FYLLS PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR 52
					// result += "<br/>NO J6 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 FYLLS PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW EAST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW EAST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 ENGRA BNA SQS AEX DAS IAH CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW SEEVR 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 ENGRA BNA SQS YUYUN BEREE3 KDFW\" readonly>";
					break;
				case "DSM": // DCA-DSM // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J60 IOW J10 DSM KDSM\" readonly>"; // CDR 00
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 STL IRK DSM KDSM\" readonly>"; // CDR 60
					result += "<br/><br/>South via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV HITMN Q19 DSM KDSM\" readonly>"; // CDR 55
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AML J149 FWA J64 BDF IOW KDSM\" readonly>";
					break;
				case "DTW": // DCA-DTW // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 KOZAR BONZZ2 KDTW\" readonly>"; // CDR 00
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS HVQ SUBWY HTROD2 KDTW\" readonly>"; // CDR 56
					result += "<br/><br/>South via RDU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN RDU SHPRD ALEAN HNN SUBWY HTROD2 KDTW\" readonly>"; // CDR 32
					result += "<br/><br/>DTW BONZZ HTROD<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY JACCI FERRL2 KDTW\" readonly>";
					result += "<br/>DTW EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 HNN FLM WWODD HANBL3 KDTW\" readonly>";
					break;
				case "ECP": // DCA-ECP // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR RSVLT EUF RRS KECP\" readonly>"; // CDR 00
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 ISUZO CABLO MAI KECP\" readonly>"; // CDR 40
					break;
				case "EYW": // DCA-EYW // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EARZZ Q131 WAALT Y289 BAHAA AR17 HIBAC EBAYY FNTSY1 KEYW\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 EBAYY FNTSY1 KEYW\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 ENEME FNTSY1 KEYW\" readonly>";
					result += "<br/><br/>West via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR HONID Q81 KARTR GIGIH KEYW\" readonly>"; // CDR 55
					break;
				case "FLL": // DCA-FLL // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EARZZ CHIEZ Y291 MAJIK CUUDA3 KFLL\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 PRMUS CUUDA3 KFLL\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 ENEME TEEKY4 KFLL\" readonly>"; // CDR 72
					// result += "<br/><br/><b>Non RNAV:</b>"; // TODDO
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>NE TO FL VIA J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG QUIWE Q93 PRMUS CUUDA3 KFLL\" readonly>";
					result += "<br/>NE TO FL VIA J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG ENEME TEEKY4 KFLL\" readonly>";
					result += "<br/>NE TO FL VIA J48 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR ZPLEN TEEKY4 KFLL\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR ZPLEN TEEKY4 KFLL\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 ENEME TEEKY4 KFLL\" readonly>";
					result += "<br/>NE TO FL VIA Q75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q83 JEVED Q97 PRMUS CUUDA3 KFLL\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 ENEME TEEKY4 KFLL\" readonly>";
					break;
				case "GRR": // DCA-GRR // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB J34 ALPHE KGRR\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 MICAH J61 PSB JHW J70 ALPHE J34 HASTE KGRR\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS J149 FWA AZO KGRR\" readonly>"; // CDR 65
					break;
				case "GSO": // DCA-GSO // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC AIROW HENBY1 KGSO\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN ARGAL JAYRR KGSO\" readonly>"; // CDR 32
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA OTONE TRAKS4 KGSO\" readonly>"; // CDR 60
					break;
				case "HSV": // DCA-HSV // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV RQZ KHSV\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA SPAYD VXV RQZ KHSV\" readonly>"; // CDR 60
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR HANKO WAMPM KHSV\" readonly>"; // CDR 50
					result += "<br/><br/>South via RDU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR HANKO WAMPM KHSV\" readonly>"; // CDR 40
					/* FOS ROUTES: DCA-HSV
					DCA.DCT.LDN.J134.FLM.DCT.IIU.DCT.BNA.J39.SALMS.DCT.HSV
					DCA.DIXXE1.COLIN.J61.HUBBS.DCT.HPW.DCT.TYI.DCT.RDU.DCT.SPA.J118.GQO.DCT.HSV
					*/
					break;
				case "ICT": // DCA-ICT // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 BUM CASSO KICT\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 MCI CASSO KICT\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN Q66 METWO BNA J46 ARG RZC J182 BURDN KICT\" readonly>";
					result += "<br/><br/>North via JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J87 IRK J26 FRACA KICT\" readonly>";
					result += "<br/>South via VUZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VUZ J14 LIT TUL KICT\" readonly>";
					// FOS RTE: KDCA LDN J134 COLNS J6 HVQ J78 FAM J98 SGF KICT
					break;
				case "ILM": // DCA-ILM // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK KILM\" readonly>"; // CDR 00
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 MELTN SBV RDU FAY V296 ILM KILM\" readonly>"; // CDR 50
					break;
				case "IND": // DCA-IND // Updated 10-24-2025
					result += "<!-- Updated 10-24-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS PLASH SNKPT2 KIND\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW J64 CASIO RINTE SNKPT2 KIND\" readonly>"; // CDR 18
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN DOOGE HAGAL GIIBS4 KIND\" readonly>"; // CDR 55
					break;
				case "JAX": // DCA-JAX // Updated 05-01-2026
					result += "<!-- Updated 05-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 SESUE ESENT LUNNI2 KJAX\" readonly>"; // CDR 00
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA NEALS Q147 BURGG IRQ FINNE OHDEA2 KJAX\" readonly>"; // CDR 60
					result += "<br/><br/>NE TO FL VIA Q97 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 ELMSZ JROSS ESENT LUNNI2 KJAX\" readonly>";
					break;
				case "JFK": // DCA-JFK // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD T287 DONIL T315 PANZE V44 CAMRN KJFK\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB SAWED Q108 SIE CAMRN5 KJFK\" readonly>"; // CDR 40
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW MEMMS PUCKY1 KJFK\" readonly>"; // CDR 15
					result += "<br/><br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW MEMMS PUCKY1 KJFK\" readonly>";
					break;
				case "LAS": // DCA-LAS // Updated 12-04-2026
					result += "<!-- Updated 12-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 CIM J96 GUP HAHAA RKSTR4 KLAS\" readonly>"; // Basee on CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB J34 BAE J16 MCW J148 CYS EKR HVE GGAPP CHOWW4 KLAS\" readonly>"; // CDR 18
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VUZ J14 IRW J78 ABQ J72 GUP HAHAA RKSTR4 KLAS\" readonly>"; // CDR 50
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>BUM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 BUM J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>FAM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ J78 FAM SGF ICT GCK J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>FDRER<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 BFOLO FIBER HRISN Q30 IZAAC EIC J4 ABI CME J15 ABQ J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>HLC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW J64 FWA WHETT DARCY EDENS LMN HTHWY HLC J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>HNKER 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV LAJUG Q68 LITTR TXK BYP UKW HNKER TXO J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>HNKER 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 BFOLO FIBER HRISN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER TXO J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>JCT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 NIOLA GRGIA ARNNY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT FUSCO CNX HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>LAS NO DVC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 STL ICT TOTOE CIM GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE FST CNM CME CNX HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>LNK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J60 HVE GGAPP CHOWW4 KLAS\" readonly>";
					result += "<br/>MCI WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 MCI J24 SLN J102 ALS J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>MCW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB FNT J36 BAE MCW ONL J114 DVV J60 HVE GGAPP CHOWW4 KLAS\" readonly>";
					result += "<br/>PNH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG FSM IRW PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>PNH 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN Q66 LITTR KOMMA IRW J6 PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>ROCKIES S 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG TUL MMB FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>SLN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW J64 FWA WHETT DARCY EDENS STJ SLN J102 ALS J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>STL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>TUL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG TUL MMB FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
					break;
				case "LAX": // DCA-LAX // Updated 08-29-2026
					result += "<!-- Updated 08-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 STL J24 MCI J80 HLC SKWYR Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/>South/IRW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN Q66 BAZOO FSM IRW J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // Based on CDR 51
					// result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VUZ J14 PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR 50
					result += "<br/><br/>North via JOT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J60 DVV ZAKRY Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 LITTR BYP BGS J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>South via VUZ/EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDCA LDN HNN FLM J134 BUM ICT LBL FTI J8 GUP J96 DRK J231 TNP JLI VISTA3 KLAX\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>BUM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 BUM ICT TOTOE FTI J8 GUP J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>FAM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ J78 FAM SGF TOTOE CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>FDRER<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 BFOLO FIBER HRISN Q30 IZAAC EIC J4 ABI EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>HLC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW J64 FWA WHETT DARCY EDENS LMN PWE HLC J64 TBC JASSE Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/>HNKER 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD Q68 LITTR TXK BYP UKW HNKER CNX J74 SJN J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>HNKER 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 BFOLO FIBER HRISN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER CNX J74 SJN J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>JCT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 NIOLA GRGIA ARNNY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>LNK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J60 HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>MCI WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 MCI J24 SLN J102 ALS J44 RSK J64 TBC JASSE Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/>MCW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB FNT J36 BAE MCW ONL J114 DVV J60 HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>PNH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG FSM IRW PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>PNH 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN Q66 LITTR KOMMA IRW J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>ROCKIES S 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG TUL MMB FTI J8 GUP J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>SLN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW J64 FWA WHETT DARCY EDENS STJ SLN J96 GCK CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>STL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J110 STL Q176 CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>TUL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG TUL MMB FTI J8 GUP J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					break;
				case "LGA": // DCA-LGA // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD SPEAK PROUD2 KLGA\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD MAEVE Q439 SARDI RICED KEYED EEGOR PRENO KLGA\" readonly>"; // CDR 20
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 FORTT MIP MIP4 KLGA\" readonly>"; // CDR 10
					result += "<br/><br/>LIMBO NORTH (Max FL070)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SOOKI5 SWANN V268 LEEAH V1 CYN RBV V123 APPLE KLGA\" readonly>";
					result += "<br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW ITH RAHKS VADDR1 KLGA\" readonly>";
					break;
				case "LIT": // DCA-LIT // Updated 11-10-2025
					result += "<!-- Updated 11-10-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD Q68 LITTR KLIT\" readonly>"; // CDR 00
					// FOS RTE: DCA-CSN.J48-MOL.J22-VXV-MEM.J66-LIT
					break;
				case "MCI": // DCA-MCI // Updated 11-10-2025
					result += "<!-- Updated 11-10-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 STL EUING RUDDH3 KMCI\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT BULET RUDDH3 KMCI\" readonly>"; // CDR 18
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VLKNN Q116 SGF NELVY MHOMS3 KMCI\" readonly>"; // CDR 50
					// KDCA CLTCH3 MAULS SITTR Q34 SWAPP HITMN TWITS KRTNY MHOMS3 KMCI
					break;
				case "MCO": // DCA-MCO // Updated 03-24-2026
					result += "<!-- Updated 03-24-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EARZZ Q131 WAALT Y289 BAHAA HIBAC ALYNA4 KMCO\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB MOXXY Q85 LPERD SNFLD3 KMCO\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 TEUFL WHYYT GRNCH5 KMCO\" readonly>"; // CDR 72
					result += "<br/><br/>East/WATRS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD SIE B24 LYNUS SILLY HOBOH Y488 STERN Y493 BAHAA HIBAC ALYNA4 KMCO\" readonly>";
					result += "<br/>West via ATL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR ZJAYX GRNCH5 KMCO\" readonly>"; // CDR 62
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>NE TO FL VIA J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG QUIWE Q93 GIPPL Q85 LPERD SNFLD3 KMCO\" readonly>";
					result += "<br/>NE TO FL VIA J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG WHYYT GRNCH5 KMCO\" readonly>";
					result += "<br/>NE TO FL VIA J48 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR ZJAYX GRNCH5 KMCO\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR ZJAYX GRNCH5 KMCO\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 PUPYY WHYYT GRNCH5 KMCO\" readonly>";
					result += "<br/>NE TO FL VIA Q75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q83 ROYCO Q85 LPERD SNFLD3 KMCO\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 TEUFL WHYYT GRNCH5 KMCO\" readonly>";
					result += "<br/>NE TO FL VIA Q97 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 ELMSZ IGARY Q85 LPERD SNFLD3 KMCO\" readonly>";
					//result += "<br/><br/><b>Non RNAV</b>"; // TODDO
					break;
				case "MEM": // DCA-MEM // Updated 11-10-2025
					result += "<!-- Updated 11-10-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD BLUZZ5 KMEM\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 FYLLS PXV BLUZZ5 KMEM\" readonly>"; // CDR 52
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VLKNN WASER VANZE3 KMEM\" readonly>"; // CDR 50
					// KDCA CSN BKW BNA WLDER1 KMEM
					result += "<br/><br/>MEM BLUZZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 JAARE GQO TALLO VANZE3 KMEM\" readonly>";
					result += "<br/>MEM BRBBQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD BLUZZ5 KMEM\" readonly>";
					result += "<br/>NO J6 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 FYLLS PXV BLUZZ5 KMEM\" readonly>";
					break;
				case "MGM": // DCA-MGM // Updated 11-10-2025
					result += "<!-- Updated 11-10-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY KMGM\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA SPAYD VXV MGMRY KMGM\" readonly>"; // CDR 60
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 ISUZO CABLO RRS MGMRY KMGM\" readonly>"; // CDR 40
					// KDCA CLTCH3 FLASK ODF MGM KMGM
					break;
				case "MIA": // DCA-MIA // Updated 09-23-2025
					result += "<!-- Updated 09-23-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 00
					result += "<br/><br/>OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EARZZ SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR AR
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 71
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 FEEDS THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 52
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EDDYS ECG AR8 OXANA ROBBB Y493 JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>West via ATL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 FEEDS THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 52
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>MIA VIA MOGAE<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 EBAYY MOGAE BNFSH3 KMIA\" readonly>";
					result += "<br/>NE TO FL J48 1<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL J48 2<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 FEEDS THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL J48 3<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL J6<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL Q409<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 ISUZO BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/>NE TO FL Q75 1<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>NE TO FL Q75 2<span style=\"color:red\"> (Coord Req)</span>:<input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 TEEEM BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA COLIN HCM ISO ILM CHS SSI OMN ANNEY4 KMIA\" readonly>";
					break;
				case "MSY": // DCA-MSY // Updated 11-10-2025
					result += "<!-- Updated 11-10-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 NIOLA MERDN TRSSH2 KMSY\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV HITMN Q32 CRAMM SQS J35 MCB TRSSH2 KMSY\" readonly>"; // Based on CDR 60
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY CATLN Q56 SJI MNSTR2 KMSY\" readonly>"; // CDR 50
					result += "<br/><br/>South/ZTL Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 SESUE SAV AMG DEFUN J2 SJI MNSTR2 KMSY\" readonly>";
					break;
				case "MSN": // DCA-MSN // Updated 11-10-2025
					result += "<!-- Updated 11-10-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB J34 BAE KMSN\" readonly>"; // CDR 00
					break;
				case "MSP": // DCA-MSP // Updated 03-24-2026
					result += "<!-- Updated 03-24-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB J34 VIO KAMMA KKILR4 KMSP\" readonly>"; // CDR 00
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 STL Q19 DSM ROKKK NITZR4 KMSP\" readonly>"; // Based on CDR M3
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>MSP BLUEM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB FNT IDIOM MUSCL4 KMSP\" readonly>";
					result += "<br/>MSP EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB FNT GRB COLDD BAINY4 KMSP\" readonly>";
					result += "<br/>MSP KKILR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 HNN FLM J24 VHP JOT MNOSO BLUEM5 KMSP\" readonly>";
					result += "<br/>MSP SE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB ZOHAN SAW DLH GGULL BAINY4 KMSP\" readonly>";
					break;
				case "OKC": // DCA-OKC // Updated 08-05-2025
					result += "<!-- Updated 08-05-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ J78 FAM SGF DRLER MURAH3 KOKC\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 CREEP J110 STL J8 SGF DRLER MURAH3 KOKC\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 BFOLO YAALL J14 KLUBB DWINE RIFFL3 KOKC\" readonly>"; // CDR 55
					result += "<br/><br/>North via JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J87 BUM LFRED MURAH3 KOKC\" readonly>"; // CDR 18
					result += "<br/>South via THRSR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VLKNN LIT KLUBB DWINE RIFFL3 KOKC\" readonly>"; // CDR 50
					break;
				case "ORD": // DCA-ORD // Updated 11-10-2025
					result += "<!-- Updated 11-10-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS J149 ROD WATSN4 KORD\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 JST GRACE ALEEE Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 HNN FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AML J149 FWA KORD\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>ORD EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS J149 ROD WATSN4 KORD\" readonly>";
					result += "<br/>ORD FWA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 HNN FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO VEECK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW WEEVR Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/>ORD NO VEECK WATSN 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW RRONS KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD OXI ROYKO 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB RRONS Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD PAITN WATSN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 HNN FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					break;
				case "ORF": // DCA-ORF // Updated 11-10-2025
					result += "<br/><br/><b>Faa Pref Route (Avg FL130):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 COLIN T291 FAGED CORET STEIN KORF\" readonly>";
					// FOS RTE: DCA.AMEEE1.SCOOB.DCT.TERKS.DCT.ORF
					break;
				case "DJT": // DCA-DJT // Updated 11-07-2026
					result += "<!-- Updated 11-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EARZZ Q131 WAALT Y289 DULEE CLMNT3 KDJT\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 KENLL CPTAN4 KDJT\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG WIGVO Q77 SHRKS Q89 PRMUS KENLL CPTAN4 KDJT\" readonly>"; // CDR 55
					result += "<br/><br/>West via VXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR ZPLEN VUUDU3 KDJT\" readonly>"; // CDR 53
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAPE LAUNCH 1A<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 JEVED ROKKT CPTAN4 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG QUIWE Q93 KENLL CPTAN4 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG ENEME VUUDU3 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA J48 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR ZPLEN VUUDU3 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR ZPLEN VUUDU3 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 ENEME VUUDU3 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA Q75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q83 JEVED Q97 KENLL CPTAN4 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 ENEME VUUDU3 KDJT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDCA COLIN HUBBS HCM ISO ILM CHS CAKET Q97 KENLL OMN MLB STOOP4 KDJT\" readonly>";
					break;
				case "PHL": // DCA-PHL // Updated 11-10-2025
					result += "<br/><br/><b>Faa Pref Route (Max FL110):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA DOCTR5 DOCTR DQO KPHL\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"DCA DOCTR5 AGARD V44 SIE JIIMS PHL\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES HAR BUNTS3 KPHL\" readonly>";
					result += "<br/><br/>TEC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA MITCH V123 SWANN T356 ODESA DQO KPHL\" readonly>";
					// FOS ROUTE: KDCA SOOKI5 SWANN V268 LEEAH HEKMN JIIMS KPHL
					break;
				case "PHX": // DCA-PHX // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>"; // Based on CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J60 LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>"; // Based on CDR 18
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 HNN IIU J78 FAM J98 SGF PER MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South via BNA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN Q66 TROVE FSM IRW J78 ZUN EAGUL6 KPHX\" readonly>"; // Based on CDR 55
					result += "<br/>South via ATL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK FUZ J66 EWM DRRVR PINNG1 KPHX\" readonly>"; // CDR 50
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>BUM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 BUM ICT TOTOE FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>FAM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ J78 FAM SGF PER MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>FDRER<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 BFOLO FIBER HRISN Q30 IZAAC EIC J4 ABI EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>HLC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW J64 FWA WHETT DARCY EDENS LMN PWE HLC J64 PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>HNKER 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD Q68 LITTR TXK BYP UKW HNKER TXO J72 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>HNKER 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 BFOLO FIBER HRISN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER TXO J72 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>JCT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 NIOLA GRGIA ARNNY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>LNK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE JOT J60 LNK HLC ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>MCI WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J80 MCI J24 SLN J96 GCK CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>MCW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB FNT J36 BAE MCW ONL PUB ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>PHX EAGUL NO ZUN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 BUM GCK J18 FTI J104 ONM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>PHX NO EAGUL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD Q68 LITTR TXK FUZ ABI J50 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>PNH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG FSM IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>PNH 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN Q66 LITTR KOMMA IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>ROCKIES S 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG FSM IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>SLN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEPEW J64 FWA WHETT DARCY EDENS STJ SLN J18 FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>STL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR J110 STL BUM ICT TOTOE FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>TUL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG TUL IFI PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					break;
				case "PIT": // DCA-PIT // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY DEMME5 KPIT\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 MICAH J61 PSB HAYNZ7 KPIT\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS HNN FEWGA7 KPIT\" readonly>"; // CDR 56
					break;
				case "PNS": // DCA-PNS // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ DARED CEW PENSI KPNS\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 ISUZO CABLO CEW PENSI KPNS\" readonly>"; // CDR 40
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 JAARE RMG MGM CEW KPNS\" readonly>";
					result += "<br/><br/>West via BNA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV BNA VUZ CEW KPNS\" readonly>";
					break;
				case "PVD": // DCA-PVD // Updated 10-06-2025
					result += "<!-- Updated 10-06-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SOOKI5 SWANN BROSS Q419 RBV Q430 CREEL HTO JORDN2 KPVD\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD DONIL DIDIO JODOE HEADI HTO JORDN2 KPVD\" readonly>"; // CDR 20
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO ARRKK WIPOR4 KPVD\" readonly>"; // CDR 10
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>SOUTH TO ZBW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD DONIL DIDIO JODOE HEADI HTO JORDN2 KPVD\" readonly>";
					result += "<br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ VIEEW MEMMS WIPOR4 KPVD\" readonly>";
					break;
				case "PWM": // DCA-PWM // Updated 03-23-2026
					result += "<!-- Updated 03-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SOOKI6 SWANN BROSS Q419 RBV Q22 LLUND EEGOR SCOGS4 KPWM\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO J49 HNK CAM CDOGG4 KPWM\" readonly>"; // CDR 46
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA DOCTR5 AGARD DONIL DIDIO JODOE HEADI CCC SCOGS4 KPWM\" readonly>"; // CDR 20
					result += "<br/><br/>ZBW MICAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q221 BIGEO J49 HNK CAM CDOGG4 KPWM\" readonly>";
					break;
				case "RDU": // DCA-RDU // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL220):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA JDUBB4 MELTN ALDAN4 KRDU\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 COLIN TAPPA HOUKY TAQLE3 KRDU\" readonly>"; // CDR 01
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA GVE HPW TYI BRADE6 KRDU\" readonly>";
					break;
				case "ROC": // DCA-ROC // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q227 STUBN GIBBE KROC\" readonly>"; // CDR 00
					// FOS RTE: KDCA HORTO4 BUFFR JST JHW CLUNG KROC
					// FOS RTE: KDCA JERES J227 ULW V31 GIBBE KROC
					result += "<br/><br/>WEVEL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL KROC\" readonly>";
					break;
				case "RSW": // DCA-RSW // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 SLOJO Q103 CYNTA SHFTY6 KRSW\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN BEETN JIMAR DEEEZ Q409 PUPYY CYNTA SHFTY6 KRSW\" readonly>"; // CDR 40
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR HONID Q81 NICKI PLYER TYNEE4 KRSW\" readonly>"; // CDR 53
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>NE TO FL VIA J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG IRQ WIGVO CYNTA SHFTY6 KRSW\" readonly>";
					result += "<br/>NE TO FL VIA J48 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR HONID Q81 NICKI PLYER TYNEE4 KRSW\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR HONID Q81 NICKI PLYER TYNEE4 KRSW\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 SLOJO Q103 CYNTA SHFTY6 KRSW\" readonly>";
					result += "<br/>NE TO FL VIA Q97 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 ELMSZ JROSS Q409 PUPYY Q103 CYNTA SHFTY6 KRSW\" readonly>";
					break;
				case "SAT": // DCA-SAT // Updated 09-14-2026
					result += "<!-- Updated 09-14-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 AEX CAAGE QERVO3 KSAT\" readonly>"; // CDR 00
					result += "<br/><br/><b style=\"color:orange\">Fkeys will flag anything other than CDR00 as a mandatory route violation but routes below are good.<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 STL MLC URH WINDU QERVO3 KSAT\" readonly>"; // CDR 60
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ THRSR JAMMR MERDN AEX CAAGE QERVO3 KSAT\" readonly>"; // CDR 50
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "SAV": // DCA-SAV // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 SESUE SOOOP KSAV\" readonly>"; // CDR 00
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO CTF CANTR PLZZZ KSAV\" readonly>"; // CDR 50
					result += "<br/><br/>West via HVQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 WISTA NEALS Q147 BURGG CANTR PLZZZ KSAV\" readonly>"; // CDR 60
					result += "<br/><br/>NE TO FL VIA Q97 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB PAACK Q97 ELMSZ SOOOP KSAV\" readonly>";
					break;
				case "SDF": // DCA-SDF // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 YOCKY LEDDL1 KSDF\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 LEJOY AIR UKATS DLAMP8 KSDF\" readonly>"; // CDR 18
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN RDU SHPRD CUBIM LAFOX LEDDL1 KSDF\" readonly>"; // CDR 32
					break;
				case "SRQ": // DCA-SRQ // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 SLOJO Q103 PUPYY KYYUU LUBBR4 KSRQ\" readonly>"; // CDR 00
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EARZZ Q131 WAALT Y289 BAHAA HIBAC LOOOU CRMIN CURSD KSRQ\" readonly>"; // CDR AR
					result += "<br/><br/>West via HVQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR HONID BANGZ2 KSRQ\" readonly>"; // CDR 62
					// result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>NE TO FL VIA J48 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 FLASK GOWBE BURGG KYYUU LUBBR4 KSRQ\" readonly>";
					result += "<br/>NE TO FL VIA J48 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV THRSR HONID BANGZ2 KSRQ\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR HONID BANGZ2 KSRQ\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 SLOJO Q103 PUPYY KYYUU LUBBR4 KSRQ\" readonly>";
					break;
				case "STL": // DCA-STL // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q176 BICKS PXV BOOSH3 KSTL\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS J149 EMPTY J80 VHP AARCH2 KSTL\" readonly>"; // CDR 01
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 DEWAK BNA BOOSH3 KSTL\" readonly>"; // CDR 60
					result += "<br/><br/>North via CLE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 BUFFR Q178 DJB CPONE RBS AARCH2 KSTL\" readonly>"; // CDR 18
					result += "<br/>South via VUZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR VUZ J151 VISQA BOOSH3 KSTL\" readonly>"; // CDR 40
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AML J149 EMPTY J80 VHP KSTL\" readonly>";
					break;
				case "SYR": // DCA-SYR // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA HORTO4 JERES Q227 STENT CFB T335 CORTA KSYR\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA SOOKI5 SWANN BROSS Q419 RBV Q22 LAURN CFB T335 CORTA KSYR\" readonly>"; // CDR 20
					result += "<br/>West/ZNY Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA HORTO4 JERES J211 LEONI WEVEL ELZ NABOR KSYR\" readonly>"; // CDR 11
					break;
				case "TPA": // DCA-TPA // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA JDUBB4 RRSIN GSO Q75 TEUFL BAAMF DADES2 KTPA\" readonly>";
					result += "<br/><br/>East <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 PUPYY BAAMF DADES2 KTPA\" readonly>"; // CDR 41
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ SPAYD VXV THRSR HONID MAATY5 KTPA\" readonly>";
					result += "<br/>OW <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB EARZZ Q131 WAALT Y289 BAHAA HIBAC DADES2 KTPA\" readonly>"; // CDR AR
					result += "<br/><br/>NO J75 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 PUPYY BAAMF DADES2 KTPA\" readonly>";
					result += "<br/>NO Q75 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ J85 SPA BAAMF DADES2 KTPA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA AML GVE GSO CAE AMG TAY LAL BRDGE BRDGE9 KTPA\" readonly>";
					break;
				case "TUL": // DCA-TUL // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ J78 FAM J98 SGF VINTA3 KTUL\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA WYNGS5 RAMAY Q72 HACKS J149 EMPTY J110 STL J8 SGF VINTA3 KTUL\" readonly>"; // CDR 65
					result += "<br/><b>HORTO: KDCA BUFFR Q178 LEJOY AIR J110 STL ..<\/b>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV BNA Q36 RZC TUL KTUL\" readonly>"; // CDR 55
					break;
				case "TYS": // DCA-TYS // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA CLTCH3 MAULS Q40 ALEAN VXV KTYS\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 DEWAK FOUNT VXV KTYS\" readonly>"; // CDR 60
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB COUPN RDU SHPRD BRAYN REWET VXV KTYS\" readonly>"; // CDR 32
					break;
				case "VPS": // DCA-VPS // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY CEW KVPS\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDCA AMEEE1 SCOOB GUILD Q409 ISUZO CABLO CEW KVPS\" readonly>"; // CDR 40
					break;
				case "XNA": // DCA-XNA // Updated 11-13-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q80 FAREV RAMRD ARG KXNA\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDCA REBLL5 OTTTO Q68 HVQ J78 FAM KXNA\" readonly>";
					break;
			}
		break; // End of DCA

		case "DEN":
			switch(arvl) {
				case "CLT": // DEN-CLT // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN EXTAN7 SHAYK SLN BUM BNA TAZZA FILPZ7 KCLT\" readonly>"; // CDR E1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EEONS8 WYNDM LNK J60 IOW RBS VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SLEEK2 SLEEK GCK J28 ICT SGF BNA TAZZA FILPZ7 KCLT\" readonly>"; // Based on CDR S1
					result += "<br/><br/>North via JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN CHUWY1 CHUWY ONL Q122 VIGGR ALO JOT BVT J89 IIU SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SLEEK2 SLEEK KENTO EZEEE IRW J14 VUZ THRSR PHIIL CNTLR JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN PLAIN2 GCK J28 ICT ARG VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // DEN-DFW // Updated 07-27-2025
					result += "<!-- Updated 07-27-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-27-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KDEN SLEEK2 SLEEK EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SABTH2 JOPLN TXO GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EPKEE7 GAETR ICT TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>West via RSK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN BAYLR6 TEHRU MTJ RSK J15 CME GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN PLAIN2 GCK SPS UKW8 KDFW\" readonly>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN PLAIN2 GLD J182 ICT J21 IRW FINGR9 KDFW\" readonly>";
					break;
				case "LAX": // DEN-LAX // Updated 11-09-2025
					result += "<!-- Updated 11-09-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 11-09-2025
					result += "<br/><br/>NRP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN CONNR8 WERNR ZAKRY Q88 HAKMN ANJLL4 KLAX\" readonly>"; // CDR W1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN DDRTH1 DDRTH MTU GARDD Q88 HAKMN ANJLL4 KLAX\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SMMUR2 DAAYE Q90 DNERO ANJLL4 KLAX\" readonly>"; // CDR S1
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/>: <input style=\"width:75%\" value=\"KDEN PIKES3 ALS J13 ABQ J78 DRK J231 TNP BASET5 KLAX\" readonly>";
					break;
				case "MIA": // DEN-MIA // Updated 08-22-2025
					result += "<!-- Updated 08-22-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/>OW: <input style=\"width:75%\" value=\"KDEN EPKEE7 DUUZE GCK IRW J20 EIC AEX J58 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EXTAN7 SHAYK SLN SGF Q116 MEMFS MGMRY ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SABTH2 VRONI PNH J17 ABI AGJ TNV J87 IAH J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN PLAIN2 GCK TUL LIT IGB MGM SZW RSW PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // DEN-ORD // Updated 02-20-2026
					result += "<!-- Updated 02-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN EMMYS8 ZIRKL PWE IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN CHUWY1 CHUWY ONL FOD MYRRS FYTTE7 KORD\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EPKEE7 GAETR SLN J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>South via GCK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SLEEK2 SLEEK GCK J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN PLAIN2 HCT OBH MCW JVL1 KORD\" readonly>";
					break;
				case "PHL": // DEN-PHL // Updated 01-11-2026
					result += "<!-- Updated 01-11-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-11-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KDEN EMMYS8 ZIRKL Q136 DIYAP KG66K FWA J64 EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EMMYS8 ZIRKL LNK J60 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SLEEK2 SLEEK GCK AXC VHP JST BOJID4 KPHL\" readonly>"; // CDR S1
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN CHUWY1 CHUWY ONL J148 MCW J16 BAE J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>South via LIT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EPKEE7 DUUZE GCK PER TUL LIT GENDE BURGG Q22 NYBLK SANNY GVE PAATS4 KPHL\" readonly>";
					result += "<br/><br/>IIU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EPKEE7 DUUZE GCK ICT SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EXTAN7 SHAYK MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>VHP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EXTAN7 SHAYK MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>SGF<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN EPKEE7 DUUZE GCK ICT SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>VUZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDEN EPKEE7 DUUZE GCK PER TUL LIT J14 YAALL VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN PLAIN2 HCT J60 PSB BUNTS3 KPHL\" readonly>";
					break;
				case "PHX": // DEN-PHX // Updated 01-12-2026
					result += "<!-- Updated 01-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN SMMUR2 DAAYE GUP EAGUL6 KPHX\" readonly>"; // CDR S1
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN SLEEK2 SLEEK TBE TCC CME J26 ELP DRRVR KPHX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDEN CONNR8 WERNR HVE J60 BCE CORKR MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDEN ROCKI6 HBU J10 RSK GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of DEN

		case "DFW":
			result = dfw_departures(arvl, tail, ac_type, result);
		break; // End of DFW

		case "DJT":
			switch(arvl) {
				case "CLT": // DJT-CLT // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDJT TBIRD8 VIYAP CHECR STOCR7 KCLT\" readonly>"; // CDR T0
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS GRUBR Y299 SEELO OGGRE Y436 PITRW STOCR7 KCLT\" readonly>"; // CDR S0
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT TBIRD8 SHRKS Q77 WIGVO PONZE BANKR8 KCLT\" readonly>"; // CDR T1
					result += "<br/><br/>West via TAY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC KPASA Q99 CAMJO TWINS PONZE BANKR8 KCLT\" readonly>"; // CDR K2
					result += "<br/>West via MCN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC Q116 SHEEK Q118 JOHNN MCN LLNDO PONZE BANKR8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDJT TBIRD8 VIYAP FLO RASLN1 KCLT\" readonly>";
					break;
				case "DCA": // DJT-DCA // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS GRUBR Y299 SEELO GARIC RANAY TANJA WAVES CAPSS4 KDCA\" readonly>"; // CDR S0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT TBIRD8 VIYAP Q87 RAYVO Q113 AARNN WAVES CAPSS4 KDCA\" readonly>"; // CDR T0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC KPASA Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>"; // CDR K2
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS ETECK PELCN ROWSY Y494 SILLY LYNUS B24 DASHA ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>West via VXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC Q116 SHEEK Q118 THRSR BOBBD TONIO Q34 SITTR TRUPS6 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDJT OMN CRG CHS RIC IRONS7 KDCA\" readonly>";
					break;
				case "DFW": // DJT-DFW // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC Y280 REDFN Q105 HRV J58 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR K1
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT TBIRD8 SMELZ Q116 JAWJA CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR T0
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT TBIRD8 SMELZ Q116 MEMFS LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT WELLY5 WELLY MARCI M580 MINOW ALGAE PEGLG VUH IAH CRIED BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDJT PHK ORL SZW DEFUN J2 CEW J50 AEX YEAGR4 KDFW\" readonly>";
					break;
				case "LGA": // DJT-LGA // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS GRUBR Y299 SEELO GARIC Q107 HURTS PROUD2 KLGA\" readonly>"; // CDR S0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT TBIRD8 VIYAP Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR T0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC KPASA Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR K2
					result += "<br/><br/>West via VXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC KPASA Q99 DOFFY Q79 THRSR BOBBD Q71 PSB MIP4 KLGA\" readonly>";
					break;
				case "ORD": // DJT-ORD // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDJT TBIRD8 KPASA Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR T0
					result += "<br/><b style=\"color:orange\">Anything other than CDR T0 will flag as Mandatory Route violation<\/b>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS PELCN Y309 FLRDA OGGRE Y436 DEDDY QUIWE BENBY DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR S0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT TBIRD8 SMELZ Q116 VLKNN GETME J151 FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>West/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC BAGGS REMIS Y280 REDFN Q105 HRV MCB J35 RUSLR FTZ TRTLL6 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDJT OMN CRG AMG ODF VXV J99 IIU FWA KORD\" readonly>";
					break;
				case "PHL": // DJT-PHL // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS PELCN Y309 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>"; // CDR S0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDJT TBIRD8 VIYAP Q87 JROSS Q135 RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>"; // CDR T0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT OLAKE4 JAYMC KPASA Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR K2
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS PELCN ROWSY Y494 SILLY LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					// result += "<br/><br/>ATLANTIC NORTH 1: <input style=\"width:75%\" value=\"KDJT SLIDZ4 LENDS ETECK OZENA ROWSY OTTNG HAAYY WICKE DASHA JIIMS4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDJT ORL CRG SAV CHS ILM ORF SWL VCN9 KPHL\" readonly>";
					break;
			}
		break; // End of DJT

// DLH skipped
// DRO skipped

		case "DSM":
			switch(arvl) {
				case "CLT": // DSM-CLT // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDSM DSM Q19 STL ENL PXV SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDSM PIA VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDSM IRK J45 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>South via ARG<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDSM IRK MAW BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDSM IRK STL PXV BWG VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // DSM-DFW // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 11-27-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KDSM DSM J25 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDSM LMN SGF FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDSM OVR J21 ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East via SQS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDSM IOW PIA ENL J71 MEM SQS MLU YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>West/ZKC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDSM LNK J146 GLD J197 HGO J171 TBE KENTO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDSM J25 TUL FINGR9 KDFW\" readonly>";
					break;
				case "ORD": // DSM-ORD // Updated 01-22-2026
					result += "<!-- Updated 01-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDSM MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDSM OTM BDF KORD\" readonly>";
					break;
				case "PHX": // DSM-PHX // Updated 02-19-2026
					result += "<!-- Updated 02-19-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-19-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KDSM LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDSM LNK J60 HCT J128 FQF DVC INW EAGUL6 KPHX\" readonly>";
					result += "<br/><b style=\"color:orange\">Expect reroute to GUP EAGUL6 KPHX on west side of weather.<\/b>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDSM LMN MCI J26 ICT TOTOE Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDSM LNK J60 HCT J128 FQF J10 HBU RSK GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of DSM

		case "DTW":
			switch(arvl) {
				case "CLT": // DTW-CLT // Updated 09-13-2025
					result += "<!-- Updated 09-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW CLVIN3 STAZE FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDTW LIDDS4 GRIVY HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR E1
					// TODO West
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW METRO4 ILLIE ROD J43 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // DTW-DCA // Updated 11-13-2025
					result += "<!-- Updated 11-13-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW LIDDS4 GRIVY BUCKO FRDMM7 KDCA\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDTW PAVYL3 ESSBE CXR PSB SKILS5 KDCA\" readonly>"; // CDR E1
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDTW CLVIN3 CLVIN RINTE HNN HVQ TRUPS6 KDCA\" readonly>"; // CDR S1
					break;
				case "DFW": // DTW-DFW // Updated 07-08-2026
					result += "<!-- Updated 07-08-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW SNDRS3 BGHRT STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR S1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW MIGGY3 SLLAP Q440 IDIOM ODI MCW OVR IRW IBAKE VKTRY2 KDFW\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW BARII3 SINKR IIU RAMRD SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR S2
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW KAYLN3 SMUUV OBK MZV IRK J26 ICT IFI HOFFF VKTRY2 KDFW\" readonly>"; // CDR W2
					result += "<br/><br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW BARII3 SINKR PXV ARG FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR P1
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDTW METRO4 ILLIE FWA VHP J24 STL J8 SGF RZC FSM FINGR9 KDFW\" readonly>";
					break;
				case "LGA": // DTW-LGA // Updated 11-25-2025
					result += "<!-- Updated 11-25-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW PAVYL3 ESSBE CXR J146 ETG MIP4 KLGA\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW HHOWE4 LNCON JHW GEE HANKK RKA HAARP4 KLGA\" readonly>"; // CDR P2
					result += "<br/><br/>North via YYZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDTW ZETTR4 TANKO Q818 DERLO Q935 FABEN RKA HAARP4 KLGA\" readonly>";
					break;
				case "MIA": // DTW-MIA // Updated 01-22-2026
					result += "<!-- Updated 01-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW CLVIN3 STAZE FLM J43 VXV THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR P1
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW LIDDS4 GRIVY AIR ASERY Q39 CLAWD CAE GURGE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW KAYLN3 SMUUV DARCY DREGS DUMGE SCOTO SWAPP Q79 THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR W1
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW CLVIN3 STAZE BZM FLO EBEAR DUUNK Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW CLVIN3 STAZE FLM SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					break;
				case "ORD": // DTW-ORD // Updated 01-22-2026
					result += "<!-- Updated 01-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW KAYLN3 SMUUV WYNDE3 KORD\" readonly>"; // CDR P1
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW KAYLN3 SMUUV WYNDE WYNDE3 KORD\" readonly>"; // CDR S1
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW DUNKS J70 PMM KORD\" readonly>";
					break;
				case "PHL": // DTW-PHL // Updated 09-28-2025
					result += "<!-- Updated 09-28-2025 P -->"
					result += "<br/><br/><b>Faa Pref Route (Avg FL310):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KDTW PAVYL3 ESSBE CXR EWC JST BOJID4 KPHL\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW HHOWE4 BROKK J70 JHW CFB SPUDS7 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KDTW CLVIN3 STAZE SITTR Q34 GVE PAATS4 KPHL\" readonly>"; // CDR S1
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KDTW METRO4 MAARS ACO EWC PSB BUNTS3 KPHL\" readonly>";
					break;
				case "PHX": // DTW-PHX // Updated 01-22-2026
					result += "<!-- Updated 01-22-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 01-22-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KDTW KAYLN3 SMUUV OBK MZV J18 GCK CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW KAYLN3 SMUUV OBK DSM LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW BARII3 SINKR VHP J110 BUM Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via FSD<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW TRMML4 GNZOE ZOHAN GRB FSD J114 YANKI FQF J10 RSK GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South via ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW BARII3 SINKR VHP J110 STL J134 ICT J26 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>South via TXK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KDTW BARII3 SINKR PXV J131 FUZ J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KDTW STL BUM ICT LBL CIM J134 GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of DTW

		case "ECP":
			switch(arvl) {
				case "CLT": // ECP-CLT // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KECP PZD PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KECP CABLO TEEEM WURFL CHECR STOCR7 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KECP GONDR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>West via MGM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KECP DEFUN MGM TAZZA FILPZ7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KECP PZD PONZE BANKR8 KCLT\" readonly>";
					break;
				case "DCA": // ECP-DCA // Updated 11-25-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KECP CAMJO Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>";
					break;
/* FOS ROUTES ECP-DCA
ECP.DCT.DAWWN.DCT.LAYUH.DCT.KTOWN.Q56.KIWII.DCT.WAVES.CAPSS3.DCA
ECP.DCT.JOHNN.Q118.THRSR.DCT.BOBBD.DCT.TONIO.Q34.SITTR.TRUPS5.DCA
ECP-TEEEM.Q99-POLYY-TUBAS-RDU-WAVES DCA
*/

				case "DFW": // ECP-DFW // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 04-11-2026
					result += "<br/><br/><input style=\"width:75%\" value=\"KECP DEFUN CEW J50 MCB PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KECP DEFUN MGM VUZ J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KECP CEW SJI Q56 HRV KCEEE TKNIQ IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KECP CEW J50 MCB AEX YEAGR4 KDFW\" readonly>";
					break;
				case "ORD": // ECP-ORD // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KECP RRS VUZ J151 FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KECP PZD THRSR Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KECP DEFUN CEW GCV MEM J187 FTZ TRTLL6 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of ECP

		case "EGE":
			switch(arvl) {
				case "DFW": // EGE-DFW // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEGE APRES2 RUBAY COORZ BRK EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\">The mandatory route uses an NRS waypoint (KD45W) but it never appears in the ATC clearance<\/b>";
					result += "<br/><br/>GYPSUM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEGE GYPSM6 RLG COORZ EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEGE APRES2 RUBAY COORZ FQF J80 GLD GCK MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEGE APRES2 RUBAY COORZ PUB Q37 IMMAS BGS GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "JFK": // EGE-JFK // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-29-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KEGE APRES2 RUBAY DVV J60 JOT GIJ J554 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					//result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KEGE APRES2 BELGN GLL AYOLE Q114 LEONG IOW J146 GIJ J554 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEGE APRES2 BELGN CYS J148 MCW J16 BAE J34 VIO SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEGE RUBAY FQF J80 GLD PENUT Q148 VEGUC Q128 ECIGE MEM J66 RMG HRTWL Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "MIA": // EGE-MIA // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-29-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KEGE RUBAY FQF LAA MMB J98 IRW J20 EIC SWEUP HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>North/Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEGE RUBAY FQF J80 GLD J182 RZC MEM LDK ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEGE RUBAY COORZ PUB PNH J17 ABI AGJ TNV J87 IAH J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEGE RUBAY COORZ PUB PNH J17 ABI CWK MUSYL KELPP ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of EGE

		case "ELP":
			switch(arvl) {
				case "DFW": // ELP-DFW // Updated 05-01-2026
					result += "<!-- Updated 05-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KELP TDOWN3 SFL INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP LATVE3 CME TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP NEVUE3 FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>DFW BOOVE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP LATVE3 CME TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KELP NEVUE3 FST J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KELP ELP J50 INK ACT YEAGR4 KDFW\" readonly>";
					break;
				case "LAX": // ELP-LAX // Updated 11-25-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KELP ATKNN5 FLOGS SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><b>If Jackal sua active:  ..  SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP ATKNN5 GREBE J86 PYRIT J78 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP ATKNN5 NOCHI OLIIN J2 IPL AMMOR OLAAA2 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KELP SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					break;
				case "ORD": // ELP-ORD // Updated 11-26-2025
					result += "<!-- Updated 11-26-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 11-26-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KELP LATVE3 CME J26 IRK SHAIN2 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP LATVE3 CME TCC GCK OVR DSM BFORD BENKY6 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP LATVE3 CME TXO J74 IRW BUM IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>North via BFF<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP ELP J86 RUTER J13 FQF BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>"; // CDR B2
					result += "<br/>South via LIT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP TDOWN3 SFL INK J4 FUZ LIT J180 FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>West Dptr<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KELP ATKNN5 SLNNK ONM J104 FTI J18 SLN J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KELP ELP CME TCC GCK J96 IRK BENKY6 KORD\" readonly>";
					break;
				case "PHX": // ELP-PHX // Updated 01-22-2026
					result += "<!-- Updated 01-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KELP ATKNN5 ATKNN DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KELP ATKNN5 GREBE J86 VERNO EAGUL EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KELP ATKNN5 NOCHI TUS HOTTT PINNG1 KPHX\" readonly>";
					break;
			}
		break; // End of ELP

		case "EUG":
			switch(arvl) {
				case "DFW": // EUG-DFW // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-30-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KEUG DSD BOI BYI Q154 KENTO PNH MDANO VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><input style=\"width:75%\" value=\"KEUG DSD BOI LYONS TCH J15 JNC ALS PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEUG DSD BOI J54 LAR LEWOY Q148 BVO HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEUG LKV BAM ELY MLF DVC CIM PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEUG OED J126 SAC AVE J6 PMD J65 DECAS BLH TFD J50 SSO J4 INK GEEKY SOCKK4 KDFW\" readonly>";
					break;
				case "PHX": // EUG-PHX // Updated 03-25-2026
					result += "<!-- Updated 03-25-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 04-30-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KEUG LMT J92 PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEUG DSD KOATA Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEUG RBG OED SAC AVE BOILE BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEUG RBG OED SAC AVE BOILE BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of EUG

// EVV skipped

		case "EWR":
			switch(arvl) {
				case "CLT": // EWR-CLT // Updated 09-30-2025
					result += "<!-- Updated 09-30-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEWR BIGGY Q75 GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR ELVAE NECCK WHITE Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR PARKE J6 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR J6
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR ELVAE NECCK DIXIE Y481 OHRYN Y488 STERN Y493 TUBBS DIZNY Y436 PITRW STOCR7 KCLT\" readonly>";
					result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR ZIMMZ Q42 MIKYG Q480 AIR HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 80
					// result += "<br/><br/>Low Alt: <input style=\"width:75%\" value=\"KEWR GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEWR BIGGY MXE GVE LYH MAJIC1 KCLT\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KEWR COATE Q436 RAAKK JHW DJB APE GZG BTSEY1 KCLT\" readonly>";
					break;
				case "DFW": // EWR-DFW // Updated 03-23-2026
					result += "<!-- Updated 03-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEWR PARKE J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR ZIMMZ Q42 MIKYG Q480 AIR J80 VHP J24 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // Based on CDR U8
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR LANNA J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR CQ
					// result += "<br/>South: <input style=\"width:75%\" value=\"KEWR BIGGY Q75 GVE LYH COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR 75
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR ELVAE NECCK WHITE Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY MERDN YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>DFW EAST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR NEWEL J60 DJB CPONE JOT MZV IRK MCI ICT IRW HOFFF JOVEM6 KDFW\" readonly>"; // CDR UN
					result += "<br/>SEEVR 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR PARKE J6 HVQ Q68 RAMRD SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR Q6
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEWR PARKE J6 HVQ J78 TUL FINGR9 KDFW\" readonly>";
					break;
				case "MIA": // EWR-MIA // Updated 05-09-2026
					result += "<!-- Updated 05-09-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEWR ELVAE NECCK WHITE Q409 CRPLR BGBRD Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR ELVAE NECCK WHITE Q409 CRPLR PAACK Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR TR
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR BIGGY Q75 GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR SA
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR ELVAE NECCK DIXIE Y481 OHRYN Y488 STERN Y493 JENKS HOAGG BNFSH3 KMIA\" readonly>"; // CDR AZ
					result += "<br/>West via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR PARKE J6 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 6A
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KEWR ELVAE NECCK WHITE SIE ORF ILM CHS SAV OMN ANNEY4 KMIA\" readonly>";
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR LANNA J48 MOL FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					break;
				case "ORD": // EWR-ORD // Updated 06-10-2025 // Mandatory Routes checked
					result += "<!-- Updated 06-10-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEWR COATE Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GAYEL J95 CFB RAAKK Q436 KAYYS WYNDE3 KORD\" readonly>"; // CDR 95
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR ZIMMZ Q42 MIKYG Q480 AIR J80 EMPTY J149 FWA WATSN4 KORD\" readonly>"; // CDR 80
					result += "<br/><br/>North via WOSIK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GAYEL Q818 WOZEE NOSIK ZOHAN OBSTR WYNDE3 KORD\" readonly>"; // CDR 1N
					result += "<br/>South/ZOB Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR PARKE J6 EYTEE J149 FWA WATSN4 KORD\" readonly>"; // CDR X6
					result += "<br/><br/>North via CAM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GREKI JUDDS CAM NOVON KENPA OBSTR WYNDE3 KORD\" readonly>"; // CDR 2K
					result += "<br/>North via GRB<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GREKI JUDDS CAM NOVON KENPA GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR GS
					result += "<br/>North/ZOB Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GREKI JUDDS CAM NOVON SIKBO NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR ZS
					result += "<br/><br/>GREKI 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GREKI JUDDS CAM Q822 GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					// result += "<br/>NY DUCT WEST: <input style=\"width:75%\" value=\"KEWR NEION Q232 DARBO J49 PSB J60 DJB ZANLA WATSN4 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEWR SAX LVZ J70 PMM KORD\" readonly>";
					break;
				case "PHX": // EWR-PHX // Updated 10-22-2026
					result += "<!-- Updated 10-22-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 10-22-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KEWR ZIMMZ Q42 MIKYG Q480 AIR J110 STL BUM ICT LBL FTI ZUN EAGUL6 KPHX\" readonly>"; // Based on CDR 80
					result += "<br/><b>Via SLN: .. AIR J80 MCI J24 SLN J96 GUP EAGUL6 KPHX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR NEWEL J60 DJB CPONE JOT J60 LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>"; // Based on CDR 60
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR ZIMMZ Q42 MIKYG Q480 AIR J110 STL BUM MMB J26 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><b>Via IRW: .. STL J8 SGF J98 IRW CDS KA18W EWM DRRVR PINNG1 KPHX<\/b>";
					// result += "<br/><br/>South: <input style=\"width:75%\" value=\"KEWR PARKE J6 HVQ Q68 LITTR MEEOW J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR LANNA J48 CSN FANPO Q40 ALEAN VXV BNA J46 TUL J78 ABQ J18 PXR KPHX\" readonly>"; // CDR 48
					result += "<br/><br/>South via ATL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR BIGGY Q75 GVE LYH COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>"; // Based on CDR 75
					result += "<br/><br/>BNA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR LANNA J48 CSN FANPO Q40 ALEAN Q66 METWO BNA J46 TUL MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>"; // Based on CDR 48
					result += "<br/>ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEWR LANNA J48 CSN FANPO Q40 NIOLA GRGIA ARNNY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR EP
					result += "<br/>KENPA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GAYEL Q818 WOZEE KENPA CESNA ONL LBF ALS GUP EAGUL6 KPHX\" readonly>"; // CDR 1K
					result += "<br/>NOSIK WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEWR GAYEL Q818 WOZEE NOSIK ZOHAN LAAKE ONL LBF ALS GUP EAGUL6 KPHX\" readonly>"; // CDR 1N
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KEWR COATE Q436 HERBA JHW Q29 CREEP J110 STL BUM ICT TOTOE FTI BUKKO ZUN EAGUL6 KPHX\"; readonly>"; // CDR 36
					break;
			}
		break; // End of EWR

		case "EYW":
			switch(arvl) {
				case "CLT": // EYW-CLT // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEYW BUFTT1 JAYMC KPASA Q99 CAMJO TWINS PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 BUFTT TOWIE ZFP GRUBR Y299 SEELO OGGRE Y436 PITRW STOCR7 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 MATLK Q77 SHRKS PONZE BANKR8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "DCA": // EYW-DCA // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEYW BUFTT1 MATLK Q87 RAYVO Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 BUFTT TOWIE ZFP PELCN SEELO GARIC RANAY TANJA WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 JAYMC Q110 SHEEK Q118 KPASA Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>";
					break;
				case "DFW": // EYW-DFW // Updated 10-11-2025
					result += "<!-- Updated 10-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEYW BUFTT1 GUFFS THMPR Y290 BLVNS Q105 HRV J58 AEX PNUTS WHINY4 KDFW\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 JAYMC Q116 JAWJA CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 JAYMC Q116 VLKNN YAALL J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 GUFFS THMPR Y290 LEV J86 IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KEYW DTSRP PNSLO TBDRL KELPP A766 SBI CRIED BEREE3 KDFW\" readonly>";
					break;
				case "MIA": // EYW-MIA // Updated 01-11-2026
					result += "<!-- Updated 01-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL170):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEYW BUFTT1 BUFTT CARNU SNDBR SNDBR3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEYW CARNU DVALL4 KMIA\" readonly>";
					break;
				case "PHL": // EYW-PHL // Updated 01-24-2026
					result += "<!-- Updated 01-24-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KEYW BUFTT1 BUFTT TOWIE ZFP PELCN Y309 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 MATLK Q87 JROSS Q135 RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KEYW BUFTT1 JAYMC Q116 SHEEK Q118 KPASA Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					// result += "<br/><br/>FL TO NE 3: <input style=\"width:75%\" value=\"KEYW BUFTT1 JAYMC Q110 SHEEK Q118 KPASA Q99 CAMJO TWINS SPA J83 APE JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KEYW SRQ TAY CAE RDU RIC SWL VCN9 KPHL\" readonly>";
					break;
			}
		break; // End of EYW

		case "FAR":
			switch(arvl) {
				case "DFW": // FAR-DFW // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFAR FAR OBH KIRKE HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFAR FAR J36 GEP ALO J233 IRK SGF FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>West/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFAR FAR RAP J17 TBE PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFAR FSD LNK ICT IRW UKW8 KDFW\" readonly>";
					break;
				case "ORD": // FAR-ORD // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFAR HSTIN Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFAR FAR J140 DLH OVETE ERNNY8 KORD\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFAR FAR FSD OVR IRK BENKY6 KORD\" readonly>";
					break;
/* FOS ROUTES: FAR-ORD
KFAR FAR J36 ODI LARVA KORD
KFAR FAR J140 DLH J89 OBK KORD
KFAR FAR J36 GEP J25 MCW JVL1 ORD
KFAR FAR V2 GEP V82 RST V24 LNR V97 JVL ORD
*/
			}
		break; // End of FAR

		case "FAT":
			switch(arvl) {
				case "DFW": // FAT-DFW // Updated 07-21-2026
					result += "<!-- Updated 07-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFAT YOSE3 NTELL CABAB Q164 ROCCY Q130 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFAT YOSE3 NTELL FRAME LANDO J65 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><b>As of 2026-07-21 NOPROCALT tag required for BULL3/YOSE3 NTELL..<\/b>";
					result += "<br/>NE Arrival<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFAT OAL4 OAL J58 MLF J28 ICT TUL HITUG SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/>Holiday/Weekend: <input style=\"width:75%\" value=\"KFAT PINNI J110 FUZZY COWBY DILCO ABQ TXO TURKI VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KFAT OAL J92 BTY BLD J72 TXO UKW8 KDFW\" readonly>";
					break;
				case "LAX": // FAT-LAX // Updated 01-10-2026
					result += "<!-- Updated 01-10-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFAT BULL3 NTELL FRAME PONDD TAFTO MUPTT IRNMN2 KLAX\" readonly>";
					break;
				case "PHX": // FAT-PHX // Updated 06-08-2026
					result += "<!-- Updated 06-08-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFAT BULL3 NTELL FRAME LANDO J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><b>As of 2026-06-11 NOPROCALT tag required for BULL3 NTELL..<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFAT OAL4 OAL J80 ILC WINEN Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFAT BULL3 NTELL FRAME LANDO J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/>South: <input style=\"width:75%\" value=\"KFAT EHF J65 BLH ARLIN4 KPHX\" readonly>";
					result += "<br/>North: <input style=\"width:75%\" value=\"KFAT OAL4 OAL BTY J92 BLD COYOT5 KPHX\" readonly>";
					break;
			}
		break; // End of FAT

		case "FCA":
		case "GPI":
			switch(arvl) {
				case "DFW": // FCA-DFW // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 05-03-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KGPI RIDDG3 MSO DBS J52 OCS J163 CHE PUB EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGPI RIDDG3 SKOTT CHOTE GTF J13 BIL CZI SNY GCK MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGPI RIDDG3 MSO DBS FBR JNC J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					break;
				case "LGA": // FCA-LGA // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 05-03-2026
					result += "<br/>NRP: <input style=\"width:75%\"; value=\"KGPI RIDDG3 SKOTT GTF MLS J90 RWF J34 BAE J70 PMM IDEAS Q186 ETG MIP4 KLGA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGPI RIDDG3 SKOTT GTF LEWIT Q140 SIKBO VAAPE VADDR1 KLGA\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KGPI RIDDG3 MSO HLN J34 BIL J151 STL J8 IIU Q108 SITTR Q34 GVE PROUD2 KLGA\" readonly>";
					break;
				case "ORD": // FCA-ORD // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 05-03-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KGPI RIDDG3 SKOTT HLN J34 BIL J16 FSD ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGPI RIDDG3 SKOTT KEETA Q142 KIXCO Q146 GEP J70 BAE LYNNI ERNNY8 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGPI RIDDG3 MSO DBS J175 LAR AKO HLC J80 MCI J26 IRK BENKY6 KORD\" readonly>";
					break;
			}
		break; // End of FCA

		case "FLG":
			switch(arvl) {
				case "DFW": // FLG-DFW // Updated 07-22-2026
					result += "<!-- Updated 07-22-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-22-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KFLG FLG1 OATES ZUN J6 ABQ J72 TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLG FLG1 OATES FLG TBC RSK CIM MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLG FLG1 OATES PXR TUS INK GEEKY BOOVE7 KDFW\" readonly>";
				break;
			}
		break; // End of FLG

		case "FLL":
			switch(arvl) {
				case "CLT": // FLL-CLT // Updated 01-28-2026
					result += "<!-- Updated 01-28-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL AGERS1 DUCEN Q87 VIYAP CHECR STOCR7 KCLT\" readonly>"; // CDR A0
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL FEALX2 ETECK GRUBR Y299 SEELO OGGRE Y436 PITRW STOCR7 KCLT\" readonly>"; // CDR X0
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 KPASA Q99 CAMJO TWINS PONZE BANKR8 KCLT\" readonly>"; // CDR H0
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL ORL CRG VIYAP OLBEC SAV FLO RASLN1 KCLT\" readonly>";					
					break;
				case "DCA": // FLL-DCA // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL FEALX2 ETECK GRUBR Y299 SEELO GARIC RANAY TANJA WAVES CAPSS4 KDCA\" readonly>"; // CDR X0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL AGERS1 DUCEN Q87 RAYVO Q113 AARNN WAVES CAPSS4 KDCA\" readonly>"; // CDR A0
					result += "<br/><br/>West via HVQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 KPASA Q118 THRSR VXV TONIO HVQ TRUPS6 KDCA\" readonly>";
					result += "<br/>WATRS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL FEALX2 ETECK PELCN ROWSY Y494 SILLY LYNUS B24 DASHA ATR LAFLN DEALE3 KDCA\" readonly>";
					//result += "<br/><br/><b>Non RNAV</b>"; // TODDO
					break;
				case "DFW": // FLL-DFW // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL BNICE2 DOLIE Y280 REDFN Q105 HRV J58 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR B1
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 SMELZ Q116 JAWJA CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR H0
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 SMELZ Q116 VLKNN YAALL J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL GLADZ4 SHAQQ M580 MINOW ALGAE PEGLG VUH IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL LAL SZW CEW J2 SJI MCB AEX YEAGR4 KDFW\" readonly>";
					break;
				case "LGA": // FLL-LGA // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL FEALX2 ETECK GRUBR Y299 SEELO GARIC Q107 HURTS PROUD2 KLGA\" readonly>"; // CDR X0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL AGERS1 DUCEN Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR A0
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 KPASA Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR H0
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL FEALX2 ETECK PELCN ROWSY Y494 YAALE Y495 OWENZ FATON HOFFI KEYED BDR PRENO KLGA\" readonly>";
					result += "<br/>West via CVG<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 KPASA Q118 VOSTK ROD KLYNE Q29 WWSHR TEESY J146 ETG MIP4 KLGA\" readonly>";
					break;
				case "ORD": // FLL-ORD // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL HROCK2 KPASA Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR H0
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL AGERS1 DUCEN Q87 VIYAP Q69 GURGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 SMELZ Q116 MEMFS ZESAM J187 FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL FEALX2 ETECK PELCN Y309 FLRDA OGGRE Y436 DEDDY QUIWE BENBY DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR X0
					result += "<br/>West/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL BNICE2 DOLIE Y280 REDFN Q105 HRV SQS MEM J187 FTZ TRTLL6 KORD\" readonly>";
					
					break;
				case "PHL": // FLL-PHL // Updated 06-04-2026
					result += "<!-- Updated 06-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL FEALX2 ETECK PELCN Y309 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>"; // CDR X0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL AGERS1 DUCEN Q87 JROSS Q135 RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>"; // CDR A0
					result += "<br/><b>If red brick, try .. RREGG Q117 KTEEE/280B Q117 SAWED/X Q97 .. <\/b>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 KPASA Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR H0
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL FEALX2 ETECK PELCN ROWSY Y494 SILLY LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>ATL NORTH 1: <input style=\"width:75%\" value=\"KFLL FEALX2 ETECK OZENA ROWSY OTTNG HAAYY WICKE DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/>FL TO NE 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL FRSBE2 STYMY Q77 WIGVO IRQ SPA J83 APE JST BOJID4 KPHL\" readonly>";
					result += "<br/>FL TO NE 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KFLL FEALX2 ETECK GRUBR OGGRE Y436 PITRW LCAPE ALWZZ OGRAE Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KFLL VACAY ORL CRG SAV CHS J121 SWL KPHL\" readonly>";
					break;
				case "PHX": // FLL-PHX // Updated 05-08-2026
					result += "<!-- Updated 05-08-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFLL BNICE2 DOLIE Y280 LEV J86 ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR B0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 SMELZ Q116 JAWJA CABLO DEFUN J2 IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR H0
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL HROCK2 SMELZ Q116 VLKNN YAALL J14 PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFLL BNICE2 DOLIE Y280 REDFN LLARE PSX SAT J138 FST J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>Full OW via SAT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KFLL GLADZ4 SHAQQ M580 MINOW HRVLK KELPP LCHLH MUSYL SAT J138 FST J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>Full OW via CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KFLL GLADZ4 SHAQQ M580 MINOW ALGAE PEGLG CRP KH87A FST J2 ELP DRRVR PINNG1 KPHX\" readonly>";
					break;
			}
		break; // End of FLL

// FNT skipped
// FOE skipped

		case "FSD":
			switch(arvl) {
				case "DFW": // FSD-DFW // Updated 06-21-2026
					result += "<!-- Updated 06-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFSD LNK ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFSD OVR J41 MCI RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFSD OBH HLC GCK EZEEE MDANO VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KFSD OVR MCI RZC FSM WILBR9 KDFW\" readonly>";
					break;
				case "ORD": // FSD-ORD // Updated 11-26-2025
					result += "<br/><br/><b>Div Recovery:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFSD MCW ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFSD FOD MYRRS FYTTE7 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "PHX": // FSD-PHX // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KFSD ONL PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFSD ONL J148 CYS DBL RSK GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via EKR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFSD ONL J148 CYS EKR J196 BCE FREDD J11 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/>South via ICT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KFSD JILRO LNK ICT LBL CIM J96 GUP EAGUL6 KPHX\" readonly>";
					break;
			}
		break; // End of FSD

		case "GEG":
			switch(arvl) {
				case "DFW": // GEG-DFW // Updated 10-29-2026
					result += "<!-- Updated 10-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-12-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KGEG LKT J52 OCS J163 CHE BRK EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG MLP J136 BIL GCC BFF GLD GCK MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG ZATIP Q73 DERSO J12 TCH J15 JNC ALS PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South via RSK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG ZATIP Q73 CRITO MLF J58 FTI TXO TURKI VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KGEG LKT J52 OCS J163 CHE PUB PNH UKW8 KDFW\" readonly>";
					break;
				case "ORD": // GEG-ORD // Updated 10-29-2026
					result += "<!-- Updated 10-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 10-29-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KGEG MLP J136 BIL J16 FSD FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG MLP J70 LWT MLS STORZ Q156 HSTIN ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG GEG J52 DBS J175 LAR HCT KP60C STJ IRK SHAIN2 KORD\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG MLP J36 DIK SMERF GEP J70 BAE LYNNI ERNNY8 KORD\" readonly>";
					result += "<br/>South/ZMP Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG GEG J52 FQF J80 MCI J26 IRK SHAIN2 KORD\" readonly>";
					break;
				case "PHX": // GEG-PHX // Updated 03-14-2026
					result += "<!-- Updated 03-14-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-14-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KGEG ZATIP Q73 WINEN Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG GEG J52 LKT PIH TCH J11 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG GEG J153 REO MVA OAL J92 PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>West/ZLC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGEG GEG J3 LKV J5 FMG J92 PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/>JUNIPER B Active<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KGEG GEG KS06G POWEL LKV J5 FMG J92 PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					break;
			}
		break; // End of GEG

// GJT skipped
// GNV skipped
// GPT skipped

		case "GRB":
			switch(arvl) {
				case "ORD": // GRB-ORD // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL170):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KGRB FAALZ ERNNY8 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KGRB J101 OBK KORD\" readonly>";
					break;
			}
		break; // End of GRB

		case "GRK":
			switch(arvl) {
				case "DFW": // GRK-DFW // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL210):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KGRK AGJ EGADS KIILO BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KGRK ABI UKW UKW7 KDFW\" readonly>";
					break;
			}
		break; // End of GRK

		case "GRR":
			switch(arvl) {
				case "CLT": // GRR-CLT // Updated 07-07-2025
					result += "<!-- Updated 07-07-2025 P -->"
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-07-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KGRR FWA FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR CRL J34 DJB J85 NEALS LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR VIO FWA MIE IIU SKYWA FILPZ7 KCLT\" readonly>";
					break;
				case "DCA": // GRR-DCA // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGRR VIO J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KGRR FWA J178 APE J30 LUISE FRDMM7 KDCA\" readonly>";
					break;
				case "DFW": // GRR-DFW // Updated 10-14-2026
					result += "<!-- Updated 10-14-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 10-14-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KGRR PMM STL FSM KOMMA RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR OBK MZV J87 IRK J26 ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR VHP PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>SE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR FWA IIU BNA SQS YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KGRR PMM STL RZC FSM FINGR9 KDFW\" readonly>";
					result += "<br/><br/>DFW FSM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR OBK MZV ROEZZ BUM J87 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR OBK MZV ROEZZ MCI TUL HITUG SEEVR4 KDFW\" readonly>";
					break;
				case "ORD": // GRR-ORD // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL160):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGRR WLTER WYNDE WYNDE3 KORD\" readonly>";
					break;
				case "PHX": // GRR-PHX // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-30-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KGRR OBK MZV J18 GCK J96 CIM ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR ADALE J34 BAE J16 MCW J148 ONL LBF HGO ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGRR GIJ RBS J19 STL J8 SGF J78 IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KGRR PMM J94 OBK MZV J18 GCK J96 CIM ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of GRR

		case "GSO":
			switch(arvl) {
				case "CLT": // GSO-CLT // Updated 01-09-2025
					result += "<!-- Updated 01-09-2025 -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL140):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO CHSLY CHSLY9 KCLT\" readonly>"; // >GSCH1 Route
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO MAJIC MAJIC1 KCLT\" readonly>";
					break;
				case "DCA": // GSO-DCA // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO JEANY1 MCDON WAVES CAPSS4 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
// FOS RTE: KGSO QUAK8 RDU THHMP CAPSS3 KDCA
				case "DFW": // GSO-DFW // Updated 12-26-2025
					result += "<!-- Updated 12-26-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO TRSHA1 BAWDS VXV MEMFS LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSO TRSHA1 TAARZ ZIEBR Q108 IIU J78 FAM FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSO TRI9 CARWN SPA THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>Northwest Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSO TRSHA1 TAARZ HVQ J24 FLM J134 ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>ZTL/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSO TRI9 CARWN ILBEE Q75 TEEEM AMG CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					break;
				case "LGA": // GSO-LGA // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO QUAK8 SBV JAXSN Q60 HURTS PROUD2 KLGA\" readonly>";
					break;
				case "MIA": // GSO-MIA // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO TRI9 CARWN EFFAY Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSO TRI9 CARWN SPA AHN HONID FROGZ5 KMIA\" readonly>";
					// GSO-CAE-SAV-ISUZO.Q93-EBAYY-TRV MIA
					break;
				case "ORD": // GSO-ORD // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO TRSHA1 TAARZ PSK HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSO TRSHA1 TAARZ PSK SITTR VLADY J149 FWA WATSN4 KORD\" readonly>";
					break;
				case "PHL": // GSO-PHL // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSO QUAK8 SBV BEARI BBDOL PAATS4 KPHL\" readonly>";
					// GSO.DCT.CREWE.DCT.RIC.DCT.PXT.DCT.ENO.DCT.DQO.DCT.PHL
					break;
			}
		break; // End of GSO

		case "GSP":
			switch(arvl) {
				case "CLT": // GSP-CLT // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL130):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSP BANKR BANKR5 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSP JALIT LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // GSP-DCA // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSP BIMMR3 DRIVN JOOLI Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					break;
				case "DFW": // GSP-DFW // Updated 07-01-2026
					result += "<!-- Updated 07-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KGSP HRS GQO MEM J66 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSP BWALL2 JLENA VXV J46 ARG RRNET BRDJE5 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGSP IPTAY CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/><br/>South: <input style=\"width:75%\"; value=\"KGSP ODF RMG VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KGSP HRS GQO MEM J66 LIT FINGR9 KDFW\" readonly>";
					break;
				case "MIA": // GSP-MIA // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSP SOTHH QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					break;
/* FOS ROUTES: GSP-MIA
KGSP SOTHH IRQ WIGVO Q77 SHRKS Q89 PRMUS Q97 DEBRL CSTAL3 KMIA
KGSP MCN SPLSH CHRGE MATCY FROGZ1 KMIA
*/
				case "ORD": // GSP-ORD // Updated 11-26-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KGSP BWALL2 JLENA DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					break;
			}
		break; // End of GSP

// GTF skipped

		case "GUC":
			switch(arvl) {
				case "DFW": // GUC-DFW // Updated 10-30-2026
					result += "<!-- Updated 10-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KGUC GYLES1 BUUTE ALS PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGUC GYLES1 HARVD PUB LBL MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KGUC HELPS ESPAN CNX J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KGUC DUFEL CIM PNH UKW8 KDFW\" readonly>";
					break;
			}
		break; // End of GUC

		case "HDN":
			switch(arvl) {
				case "DFW": // HDN-DFW // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-26-2026
					result += "<br/><br/><input style=\"width:75%\"; value=\"KHDN CHE FQF J52 HGO PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KHDN CHE FQF GCK MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KHDN CHE EKR JNC J15 RSK J58 FTI TXO TURKI VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KHDN CHE FQF J52 HGO PNH UKW8 KDFW\" readonly>";
					break;
				case "ORD": // HDN-ORD // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-26-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KHDN LAR J157 BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KHDN CHE DBL PUB GCK J96 IRK BENKY6 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KHDN CHE CYS J148 MCW JVL1 KORD\" readonly>";
					break;
			}
		break; // End of HDN

// HRL skipped

		case "HSV":
			switch(arvl) {
				case "CLT": // HSV-CLT // Updated 10-30-2026
					result += "<!-- Updated 10-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KHSV GQO TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KHSV THRSR BESTT JONZE8 KCLT\" readonly>";
					break;
				case "DFW": // HSV-DFW // Updated 12-04-2026
					result += "<!-- Updated 12-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KHSV MSL MEM J66 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\">If ATC rejects FP, make sure it is filing to ZME and not ZTL<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KHSV VISQA ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KHSV MSL SQS YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KHSV MEI MCB AEX DAS IAH J86 SPURS AGJ ACT YEAGR4 KDFW\" readonly>";
					break;
				case "ORD": // HSV-ORD // Updated 10-30-2026
					result += "<!-- Updated 10-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KHSV VISQA FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KHSV GLAZR Q118 MZZ VEECK5 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of HSV

		case "IAD":
			switch(arvl) {
				case "CLT": // IAD-CLT // Updated 10-12-2025
					result += "<!-- Updated 10-12-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAD SCRAM6 GLANC AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD JCOBY4 SCOOB COUPN CHSLY9 KCLT\" readonly>"; // CDR 32
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD RNLDI4 OTTTO Q80 WISTA LNDIZ PARQR7 KCLT\" readonly>"; // CDR 60
					result += "<br/><br/>SE Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD JCOBY4 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR C1
					result += "<br/><br/>CLT NO CHSLY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD JCOBY4 SCOOB GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAD FLUKY HANEY GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DFW": // IAD-DFW // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAD RNLDI4 OTTTO Q80 FAREV RAMRD Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD RNLDI4 OTTTO Q176 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR 60
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD CLTCH3 MAULS Q40 ALEAN Q66 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 51
					result += "<br/><br/>North via ORD<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD MCRAY2 MCRAY Q178 DJB CPONE RBS STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR 18
					result += "<br/>South via ATL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAD SCRAM6 GLANC COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR 50
					result += "<br/><br/>South/ZTL Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>"; // CDR D2
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>NO J6 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD MCRAY2 MCRAY Q178 LEJOY AIR J80 FYLLS PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>STL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD RNLDI4 OTTTO Q176 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR 60
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KIAD LDN COLNS J6 HVQ BWG ARG FSM FINGR9 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW EAST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD SCRAM6 GLANC COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW EAST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD RNLDI4 OTTTO Q80 ENGRA BNA SQS AEX DAS IAH CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW SEEVR 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAD RNLDI4 OTTTO Q80 ENGRA BNA SQS YUYUN BEREE3 KDFW\" readonly>";
					break;
			}
		break; // End of IAD

		case "IAH":
			switch(arvl) {
				case "CLT": // IAH-CLT // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI Q22 CATLN BESTT JONZE8 KCLT\" readonly>"; // CDR 3X
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH LURIC8 ORRTH IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>"; // CDR 1X
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI AWDAD SJI J2 CEW ALLMA SAV CHECR STOCR7 KCLT\" readonly>"; // Based on CDR 3J
					result += "<br/><br/>North via LIT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH INDIE8 TPAKK LIT MEM TAZZA FILPZ7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KIAH LCH5 LSU MCB J22 MEI MGM RMG SOT LIINN1 KCLT\" readonly>";
					result += "<br/><br/>CLT NO JONZE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH HOODO7 HRV SJI J2 CEW ALLMA PONZE BANKR8 KCLT\" readonly>";
					break;
				case "DFW": // IAH-DFW // Updated 08-06-2025
					result += "<!-- Updated 08-06-2025 -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH BLTWY7 CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/>DFW WEST: <input style=\"width:75%\" value=\"KIAH BLTWY7 CRIED BEREE3 KDFW\" readonly>";
					result += "<br/>SEEVR2: <input style=\"width:75%\" value=\"KIAH BNDTO6 CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH GIFFA1 GIFFA CQY CQY2 KDFW\" readonly>";
					break;result += "<br/><b>If Jackal sua active:  ..  EWM J4 SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
				case "LAX": // IAH-LAX // Updated 12-15-2025
					result += "<!-- Updated 12-15-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH BNDTO6 CRGER ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><b>If Jackal sua active:  ..  ELP J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH STYCK8 DOLEY FUZ J58 SPS J72 ABQ J78 DRK GABBL HLYWD1 KLAX\" readonly>"; // Based on CDR 9X
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH RITAA7 PSX COT DLF FST ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // Based on CDR 6X
					result += "<br/><br/>MEX OBGIY W1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH RITAA7 PSX SLENA OBGIY AGNID CUS SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>MEX OBGIY W2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH RITAA7 PSX SLENA OBGIY AGNID IMEXA AXASA ASUTA AMMOR OLAAA2 KLAX\" readonly>";
					result += "<br/>NO EWM ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH BNDTO6 CRGER JCT Q20 CNX ONM PXR BXK J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH JCT J15 FUSCO Q4 ELP J50 GBN J18 IPL JLI VISTA3 KLAX\" readonly>";
					break;
				case "MIA": // IAH-MIA // Updated 03-21-2026
					result += "<!-- Updated 03-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH GUMBY3 LLA LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI AWDAD SJI J2 DEFUN FROGZ5 KMIA\" readonly>"; // CDR 3L
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH LURIC8 ORRTH IZAAC Q30 HRISN LDK ACORI FROGZ5 KMIA\" readonly>"; // Based on CDR 1L
					result += "<br/><br/>North/Coastal WX<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH STRYA8 JBULL SJI J2 DEFUN FROGZ5 KMIA\" readonly>"; // CDR 2L
					result += "<br/>South/Coastal WX<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH HOODO7 HRV SJI J2 DEFUN FROGZ5 KMIA\" readonly>"; // CDR 5L
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH FLYZA5 KELPP ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH LCH5 LSU J2 DEFUN SZW RSW PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // IAH-ORD // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH INDIE8 TPAKK LIT J180 FTZ TRTLL6 KORD\" readonly>"; // CDR 1X
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH STRYA8 DPATY SQS CRAMM Q32 HITMN Q139 IIU HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH STYCK8 WTSON BYP TUL J87 IRK BENKY6 KORD\" readonly>"; // Based on CDR 0N
					result += "<br/><br/>East/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI Q22 MGM RMG GLAZR Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					// todo deep west
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH ELD1 ELD J29 MEM IIU FWA KORD\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>ORD JVL 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH INDIE8 INDIE TXK Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH LURIC8 HAWES SUTTN J29 CARIN MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO BENKY FYTTE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH LURIC8 HAWES SUTTN J29 CARIN MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD OXI ROYKO 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH STYCK8 WTSON BYP TUL J25 MCI J26 IRK BENKY6 KORD\" readonly>";result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-30-2026
					break;
				case "PHL": // IAH-PHL // Updated 01-10-2025
					result += "<!-- Updated 01-10-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI Q22 BEARI BBDOL PAATS4 KPHL\" readonly>"; // CDR 4M
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH LURIC8 HAWES SUTTN J29 CARIN MEMFS Q29 CREEP BLISS J152 JST BOJID4 KPHL\" readonly>"; // CDR 0F
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI AWDAD SJI J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR 4C
					result += "<br/><br/>North via JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH STYCK8 WTSON BYP TUL J87 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR 0E
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH LCH5 LSU SJI Q56 CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CEW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI AWDAD SJI J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>HITMN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH LURIC8 HAWES SUTTN J29 CARIN MEMFS Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH INDIE8 TPAKK TUL J87 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>MGM 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI Q22 CATLN FRDDO NOKIE TWINS BLAAN Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>VLKNN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH MMUGS4 GUSTI Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					break;
				case "PHX": // IAH-PHX // Updated 12-12-2026
					result += "<!-- Updated 12-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIAH PITZZ5 CRGER JCT ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR 7X
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH STYCK8 DOLEY FUZ HNKER CNX ZUN EAGUL6 KPHX\" readonly>"; // CDR 9X
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIAH RITAA7 PSX CARTI HFMAN DLF ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR 6X
					result += "<br/><br/>MEX OBGIY WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH RITAA7 PSX SLENA OBGIY AGNID CUS DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>MEX OBGIY WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIAH RITAA7 PSX SLENA OBGIY AGNID VYLLA TUS HOTTT PINNG1 KPHX\" readonly>";
					break;
			}
		break; // End of IAH

		case "ICT":
			switch(arvl) {
				case "CLT": // ICT-CLT // Updated 07-11-2026
					result += "<!-- Updated 07-11-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-11-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KICT SGF BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KICT BUM J112 FAM BWG SKYWA FILPZ7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KICT J182 RZC ARG J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // ICT-DCA // Updated 07-11-2026
					result += "<!-- Updated 07-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KICT ROKNE BUM ENL FLM HVQ FIMPA TRUPS6 KDCA\" readonly>";
					break;
				case "DFW": // ICT-DFW // Updated 07-11-2026
					result += "<!-- Updated 07-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KICT JAMEY PER IBAKE VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KICT HUSKA TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KICT JAMEY END HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KICT PER IRW FINGR9 KDFW\" readonly>";
					break;
			}
		break; // End of ICT

		case "ILM":
			switch(arvl) {
				case "CLT": // ILM-CLT // Updated 06-02-2025
					result += "<!-- Updated 06-02-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL200):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KILM OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KILM ISO RDU SDAIL CHSLY9 KCLT\" readonly>"; // Based on CDR 32
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM CRE FLLGG STOCR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV (Max FL220)</b>";
					result += "<br/><input style=\"width:75%\" value=\"KILM LAYZE LIB MAJIC1 KCLT\" readonly>";
					break;
				case "DCA": // ILM-DCA // Updated 12-07-2025
					result += "<!-- Updated 12-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KILM TYI WAVES CAPSS4 KDCA\" readonly>"; // CDR 00
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "DFW": // ILM-DFW // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KILM RAPZZ Q172 OKNEE UNJAM CHOPZ THRSR YUYUN BEREE3 KDFW\" readonly>"; // CDR 00
					// result += "<br/><input style=\"width:75%\" value=\"KILM FLO ODF GQO MEM J66 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM ILM RAPZZ FLO SPA VXV J46 BNA LIT FEWWW BRDJE5 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KILM ILM RAPZZ Q172 YUTEE IRQ THRSR VLKNN Q30 IZAAC YUYUN WHINY4 KDFW\" readonly>";
					result += "<br/><br/>North via IIU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM ILM RDU PSK ZIEBR Q108 IIU J112 FAM RZC AXXEE BRDJE5 KDFW\" readonly>";
					result += "<br/>South/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KILM ILM RAPZZ CHS SAV ALLMA CEW MCB PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KILM FLO ODF GQO MEM J66 LIT FINGR9 KDFW\" readonly>";
					break;
					break;
				case "ORD": // ILM-ORD // Updated 12-07-2025
					result += "<!-- Updated 12-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KILM ESTER RDU MOL GEFFS J149 ROD WATSN4 KORD\" readonly>"; // CDR 00
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>ORD EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM ESTER RDU MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD FWA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM ESTER RDU MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO VEECK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM FAY CLAWD HVQ BIGLE PSKUR WEEVR Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/>ORD NO VEECK WATSN 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM FAY CLAWD HVQ WWSHR RRONS KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD OXI ROYKO 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM FAY SDZ HMV DOOGE ZIEBR Q108 IIU PXV FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/>ORD PAITN WATSN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KILM ESTER RDU MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					break;

/* FOS ROUTES: ILM-ORD
KILM RDU DANCO HVQ ROD WATSN4 KORD
KILM RDU DANCO HVQ J24 FLM HEVAN BONNT VEECK5 KORD
KILM RDU DANCO HVQ J24 VHP DNV TRICH BENKY6 KORD
KILM SPA VXV J46 BNA J45 STL SHAIN2 KORD
KILM SPA VXV J99 IIU J8 STL SHAIN2 KORD
*/

/* FOS ROUTES: ILM-PHL
KILM ZORDO Q107 HURTS HUBBS HYTRA PAATS4 KPHL
KILM ORF J174 SWL JIIMS3 KPHL
KILM ISO DFENC SAWED Q97 ZJAAY JIIMS4 KPHL // MAX FL270 // PREF
KILM TYI BBDOL PAATS4 KPHL
KILM RDU BBDOL PAATS4 KPHL
*/
			}
		break; // End of ILM

		case "IND":
			switch(arvl) {
				case "CLT": // IND-CLT // Updated 08-25-2025
					result += "<!-- Updated 08-25-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL310/330):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND DAWNN1 IIU SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MAREO1 BDOCK HVQ PSK CHSLY CHSLY9 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIND OOM5 PXV J29 TINGS KM33M GOOGY J41 VUZ THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND DAWNN1 IIU VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // IND-DCA // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND MAREO1 BDOCK APE J30 LUISE FRDMM7 KDCA\" readonly>"; // CDR PR
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MEARZ7 MZZ FWA MAYZE DJB J60 PSB SKILS5 KDCA\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND DAWNN1 IIU Q108 SITTR TRUPS6 KDCA\" readonly>"; // CDR BU
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "DFW": // IND-DFW // Updated 06-09-2026
					result += "<!-- Updated 06-09-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KIND OOM5 PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND ROCKY1 STL FSM KOMMA RRNET SEEVR4 KDFW\" readonly>"; // Based on CDR PR
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND DAWNN1 MYS RAMRD Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR BG
					result += "<br/><br/>NW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MEARZ7 BVT J89 CADIZ JOT J87 MZV J18 STJ ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>SE Arr<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND DAWNN1 MYS BWG SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR SQ
					// result += "<br/>SE Arrival: <input style=\"width:75%\" value=\"KIND OOM5 PXV J29 MEM J35 SQS YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>DFW WEST: <input style=\"width:75%\" value=\"KIND OOM5 PXV ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KIND OOM5 PXV J131 LIT FINGR9 KDFW\" readonly>";
					break;

// TODO IND-EUG

				case "JFK": // IND-JFK // Updated 12-07-2025
					result += "<!-- Updated 12-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND MAREO1 BDOCK WWSHR Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>"; // CDR PR
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND DAWNN1 IIU Q108 SIE CAMRN5 KJFK\" readonly>"; // CDR BU
					//result += "<br/><br/><b>Non RNAV</b>"; // TODDO
					break;
				case "LAX": // IND-LAX // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-30-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KIND ROCKY1 STL BUM Q176 CIM J134 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIND ROCKY1 STL BUM Q176 CIM J134 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIND OOM5 PXV Q25 ARG FSM IRW J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"
					result += "<br/><br/>GTH 2: <input style=\"width:75%\" value=\"KIND DAWNN1 MYS RAMRD Q68 LITTR TXK BYP UKW GTH CNX J74 SJN J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					break;
				case "LGA": // IND-LGA // Updated 12-07-2025
					result += "<!-- Updated 12-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND MAREO1 BDOCK WWSHR TEESY J146 ETG MIP4 KLGA\" readonly>"; // CDR PR
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND DAWNN1 IIU Q108 SITTR Q34 GVE PROUD2 KLGA\" readonly>"; // CDR BU
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND OKK FWA CXR J146 ETG MIP4 KLGA\" readonly>"; // CDR KK
					break;
				case "MIA": // IND-MIA // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND DAWNN1 IIU Q79 THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND DAWNN1 IIU J99 IRQ FISHO Q93 DEBRL CSTAL3 KMIA\" readonly>"; // CDR PR
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND OOM5 PXV DITZL J151 VUZ ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MAREO1 BDOCK HVQ BKW ROA RDU ILM WAALT AR17 BAHAA HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND DAWNN1 IIU VXV AMG TAY RSW PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // IND-ORD // Updated 09-07-2025
					result += "<!-- Updated 09-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL220):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND MEARZ7 MEARZ BRATN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MAREO1 BDOCK ROD FWA WATSN4 KORD\" readonly>"; // CDR DQ
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND ROCKY1 SPI TRICH BENKY6 KORD\" readonly>";
					result += "<br/><br/>East via FAM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND OOM5 PXV FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/>West via APE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MAREO1 BDOCK APE DJB FNT WYNDE3 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND MEARZ7 MZZ OXI KORD\" readonly>";
					break;
				case "PHL": // IND-PHL // Updated 06-20-2026
					result += "<!-- Updated 06-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KIND MAREO1 UKATS BLISS JST BOJID4 KPHL\" readonly>"; // CDR PR
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MEARZ7 MZZ FWA DJB J60 PSB BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND DAWNN1 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>"; // CDR BU
					break;
				case "PHX": // IND-PHX // Updated 06-05-2025
					result += "<!-- Updated 06-05-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-05-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KIND ROCKY1 SPI J80 MCI J24 SLN J96 CIM ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIND OOM5 PXV J78 FAM J98 SGF PER MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KIND MEARZ7 BVT J89 CADIZ JOT MZV J18 GCK CIM ZUN EAGUL6 KPHX\" readonly>"; // CDR BT
					// result += "<br/><br/>BUM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KIND ROCKY1 STL J134 ICT LBL FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South via EWM: <input style=\"width:75%\" value=\"KIND DAWNN1 MYS LAJUG Q68 LITTR TXK J131 FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>North via FQF: <input style=\"width:75%\" value=\"KIND ROCKY1 SPI IRK LNK J60 HCT J128 HBU J10 RSK J161 ZUN EAGUL6 KPHX\" readonly>";
					break;
			}
		break; // End of IND

		case "JAC":
			switch(arvl) {
				case "CLT": // JAC-CLT // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-30-2026 KJAC DIVYD2 JEDHY BPI
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJAC ALPIN5 BPI BFF YANKI LNK IRK PXV SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 BOY CZI J82 FSD J16 MCW DBQ VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 JEDHY BPI OCS J154 AUTIM GLD PENUT Q148 BVO RZC ARG BNA METWO COMDY FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 BOY J32 ABR J70 BAE J89 BVT VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South via TXK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 JEDHY BPI JNC J15 RSK J58 FTI J76 SPS TXK J52 SQS HRISN Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					break;
				case "DFW": // JAC-DFW // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-30-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJAC DIVYD2 DNW CHE PUB EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 BOY MBW Q148 BVO HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 JEDHY BPI JNC J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KJAC ALPIN5 BPI OCS CHE PUB TBE PNH SPS UKW8 KDFW\" readonly>";
					break;
				case "LAX": // JAC-LAX // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-30-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJAC DIVYD2 JEDHY TCH PICHO Q842 WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC GEYSR6 NALSI OCS EKR DVC NAVJO Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC ALPIN4 KICNE MLD J158 MVA FRA AVE SADDE8 KLAX\" readonly>";
					break;
				case "ORD": // JAC-ORD // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-31-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJAC ALPIN5 BPI KURSE Q122 VIGGR MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 BOY J32 ABR GEP ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAC DIVYD2 JEDHY BPI OCS J20 FQF J80 MCI J26 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAC OCS CHE PUB GCK SLN J96 IRK BDF8 KORD\" readonly>";
					break;
			}
		break; // End of JAC

// JAN skipped

		case "JAX":
			switch(arvl) {
				case "CLT": // JAX-CLT // Updated 08-22-2025
					result += "<!-- Updated 08-22-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL270):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAX BRSTL1 BAXLY PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX CROSB2 WISPR CHECR STOCR7 KCLT\" readonly>";
					result += "<br/><b>OK to file CHS STOCR instead of CHECR STOCR if wx is moving in from the west.<\/b>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX JETIN2 CAPPS FEONA THRSR BESTT JONZE8 KCLT\" readonly>";
 					// result += "<br/><br/><b>Non RNAV</b>"; // TODDO
					break;
				case "DCA": // JAX-DCA // Updated 03-21-2026
					result += "<!-- Updated 03-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAX CROSB2 WISPR JROSS Q87 RAYVO Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJAX FEMON Y438 BAHAA Y493 COACH AR24 JAZZI AR3 GARIC RANAY TANJA WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJAX BRSTL1 ALLMA THRSR BOBBD TONIO Q34 SITTR TRUPS6 KDCA\" readonly>";
					break;
				case "DFW": // JAX-DFW // Updated 10-22-2026
					result += "<!-- Updated 10-22-2026 P -->";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJAX JETIN2 CAPPS CABLO DEFUN J2 CEW J50 MCB PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX BRSTL1 ALLMA MGM J20 MHZ YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX JETIN2 CAPPS CABLO DEFUN J2 CEW SJI Q56 HRV KCEEE TKNIQ IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North via LIT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX BRSTL1 ALLMA LGC VUZ J14 LIT FEWWW SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KJAX TAY CEW LCH DAS IAH CWK AGJ ACT YEAGR4 KDFW\" readonly>";
					break;
				case "MIA": // JAX-MIA // Updated 07-26-2025
					result += "<!-- Updated 07-26-2025 -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAX EXBOX2 EXBOX DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX JETIN2 JAYJA BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAX SAWGY3 OMN TRV ANNEY4 KMIA\" readonly>";
					break;
				case "ORD": // JAX-ORD // Updated 10-31-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAX CROSB2 WISPR GURGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJAX CROSB2 WISPR GURGE Q93 QUIWE SPA J83 APE J178 FWA WATSN4 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX BRSTL1 ALLMA THRSR GQO HITMN BNA FAM FTZ PIA BENKY BENKY6 KORD\" readonly>";
					result += "<br/><br/>West via MEI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX JETIN2 CAPPS SZW CEW KT12M MEI MEM J187 FTZ TRTLL6 KORD\" readonly>";
					break;
				case "PHL": // JAX-PHL // Updated 10-12-2025
					result += "<!-- Updated 10-12-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAX CROSB2 WISPR JROSS Q135 RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJAX FEMON Y438 BAHAA Y493 ROWSY Y309 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX CROSB2 WISPR GURGE Q69 BLAAN Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX BRSTL1 ALLMA ODF KONGO Q71 EMNEM JST BOJID4 KPHL\" readonly>";
					// result += "<br/><br/>FLORIDA TO NE 1: <input style=\"width:75%\" value=\"KJAX CROSB2 WISPR JROSS Q87 ALWZZ OGRAE Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJAX SAV KONEY JROSS ELMSZ RAPZZ ILM ISO ORF SWL VCN9 KPHL\" readonly>";
					break;
				case "PHX": // JAX-PHX // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-31-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJAX JETIN2 CAPPS CABLO DEFUN J2 LSU KH03G CLL Q4 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX BRSTL1 ALLMA VUZ J14 LIT J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJAX JETIN2 CAPPS CABLO DEFUN J2 SJI Q56 SAT J138 FST J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of JAX

		case "JFK":
			switch(arvl) {
				case "AUS": // JFK-AUS // Updated 05-13-2026
					result += "<!-- Updated 05-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 LITTR TXK WINDU SEWZY6 KAUS\" readonly>"; // CDR J6
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 LARRI J110 STL J8 SGF J98 TUL J87 CVE WINDU SEWZY6 KAUS\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 AEX LUKKN WLEEE7 KAUS\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>"; // TODO q routes?
					// result += "<br/><input style=\"width:75%\" value=\"KJFK RBV Q430 COPES Q75 GVE ALEAN VXV SQS AEX LUKKN WLEEE7 KAUS\" readonly>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 ZJAAY Q97 SAWED MOXXY Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI J2 LCH DBOYS WLEEE7 KAUS\" readonly>";
					break;
				case "CLT": // JFK-CLT // Updated 12-11-2026
					result += "<!-- Updated 12-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK RBV Q430 COPES Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 ZJAAY Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 80
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK SHIPP Y488 STERN Y493 TUBBS DIZNY Y436 PITRW STOCR7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 MOL LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DFW": // JFK-DFW // Updated 09-23-2025
					result += "<!-- Updated 09-23-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 COLNS Q176 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR B7
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR CQ
					result += "<br/><br/>NW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J80 VHP J24 STL BUM ICT IRW IBAKE VKTRY2 KDFW\" readonly>"; // CDR U8
					// result += "<br/>NO J6 1: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 ALEAN VXV J46 SOPIE Q68 LITTR MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J80 VHP J110 STL J8 SGF J98 IRW FINGR9 KDFW\" readonly>";
					break;
				case "LAS": // JFK-LAS // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 01-31-2026
					result += "<br/><br/>NRP<input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>"; // CDR ST
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 DANNR RAV Q62 WATSN JOT J60 LNK J146 GLD J197 DVC TYEGR CHOWW4 KLAS\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 RAMRD ARG FSM IRW J6 PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>"; // Based on CDR P2
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK COATE Q436 RAAKK Q438 RUBYY DABJU J36 BAE MCW ONL J114 DVV J60 HVE GGAPP CHOWW4 KLAS\" readonly>"; // Based on CDR CW
					result += "<br/>South via TXK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 BFOLO SQS TXK SPS J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
					/* TODO
					result += "<br/>ABI: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 BFOLO FIBER HRISN Q30 IZAAC EIC J4 ABI CME J15 ABQ J72 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>LNK: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 HVE GGAPP CHOWW4 KLAS\" readonly>";
					result += "<br/>MCI WEST: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J80 MCI SLN J102 ALS J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>MEX OBGIY WEST 2: <input style=\"width:75%\" value=\"KJFK RBV Q430 COPES Q75 GVE LYH COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX THX PNG AGNID VYLLA J92 DRK ELLDA RKSTR4 KLAS\" readonly>";
					result += "<br/>NY DUCT WEST (FL220 to PSB): <input style=\"width:75%\" value=\"KJFK NEION Q232 DARBO J49 PSB J60 HVE GGAPP CHOWW4 KLAS\" readonly>";
					result += "<br/>ONL: <input style=\"width:75%\" value=\"KJFK GAYEL Q818 WOZEE Q935 HOCKE GRB GEP ONL J114 DVV J60 HVE GGAPP CHOWW4 KLAS\" readonly>";
					result += "<br/>ROCKIES SOUTH 1: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 RAMRD ARG TUL MMB FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/>SLN: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 DANNR RAV J64 BDF STJ SLN J102 ALS J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					result += "<br/>STL: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J110 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>";
					*/
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 ZJAAY Q97 SAWED GUILD Q409 MRPIT CEELY Q172 YUTEE THRSR VLKNN LITTR IRW J14 PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
					break;
				case "LAX": // JFK-LAX // Updated 12-15-2025
					result += "<!-- Updated 12-15-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 12-15-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J80 MCI J24 SLN J102 ALS J44 RSK J64 TBC JASSE Q90 DNERO ANJLL4 KLAX\" readonly>"; // CDR PH
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 DANNR RAV J64 FWA WHETT DARCY EDENS WELKY Q90 DNERO ANJLL4 KLAX\" readonly>"; // CDR 64
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ J78 FAM SGF TOTOE CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR 6F
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK COATE Q436 RAAKK Q438 RUBYY DABJU J36 BAE MCW ONL J148 CYS EKR J100 SAKES PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>"; // Based on CDR CW
					result += "<br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 RAMRD ARG FSM IRW PNH J78 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR P1
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 ZJAAY Q97 SAWED MOXXY Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					break;
				case "MIA": // JFK-MIA // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 KALDA Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 ZJAAY Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 6A
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK SHIPP Y488 STERN Y493 JENKS HOAGG BNFSH3 KMIA\" readonly>"; // CDR AZ
					// result += "<br/><br/>ATLANTIC SOUTH 1: <input style=\"width:75%\" value=\"KJFK SHIPP Y488 OHRYN AZEZU CROAK METZZ OOONN WHOOS WEAKK JENKS HOAGG BNFSH3 KMIA\" readonly>";
					// result += "<br/>VACAPES SOUTH 1: <input style=\"width:75%\" value=\"KJFK SHIPP Y488 OHRYN AZEZU CROAK METZZ OOONN WHOOS WEAKK JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 MOL FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK WAVEY EMJAY J174 ORF J121 CHS CAKET KENLL OMN KMIA\" readonly>";
					break;
				case "ORD": // JFK-ORD // Updated 07-01-2026
					result += "<!-- Updated 07-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK COATE Q436 KAYYS WYNDE3 KORD\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK GAYEL Q818 WOZEE NOSIK ZOHAN OBSTR WYNDE3 KORD\" readonly>"; // CDR 1N
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 EYTEE J149 FWA WATSN4 KORD\" readonly>"; // CDR X6
					result += "<br/><br/>GREKI 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK GREKI JUDDS CAM Q822 GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					// result += "<br/>NY DUCT WEST (FL220 to PSB) <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK NEION Q232 DARBO J49 PSB J60 DJB FWA KORD\" readonly>";
					/// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KJFK FJC PSB J60 DJB KORD\" readonly>";
					break;
				case "PHL": // JFK-PHL // Updated 07-08-2025
					result += "<!-- Updated 07-08-2025 -->";
					result += "<br/><br/><b>Div Recovery (Max FL080)</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK DIXIE V16 VCN V184 OOD KPHL\" readonly>";
					result += "<br/><br/>TEC: <input style=\"width:75%\" value=\"KJFK DIXIE T224 JIIMS KPHL\" readonly>";
					break;
				case "PHX": // JFK-PHX // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 01-31-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J110 STL Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 DANNR RAV Q62 WATSN JOT J60 LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 RAMRD ARG FSM IRW J6 ZUN EAGUL6 KPHX\" readonly>"; // CDR P1
					result += "<br/>ZID Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 ALEAN Q66 BAZOO MKL KM33I FSM IRW J6 ZUN EAGUL6 KPHX\" readonly>"; // Based on CDR P2
					result += "<br/><br/>North via ONL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK COATE Q436 RAAKK Q438 RUBYY DABJU J36 BAE MCW ONL PUB ALS GUP EAGUL6 KPHX\" readonly>"; // CDR CW					
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 BFOLO SQS TXK J42 FUZ J4 ABI J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/><br/>MEX OBGIY WEST 2: <input style=\"width:75%\" value=\"KJFK RBV Q430 COPES Q75 GVE LYH COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX THX PNG AGNID VYLLA TUS HOTTT PINNG1 KPHX\" readonly>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 ZJAAY Q97 SAWED MOXXY Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ J78 PXV J131 LIT J66 EWM SSO SUNSS8 KPHX\" readonly>";
					break;
				case "PIT": // JFK-PIT // Updated 12-15-2025
					result += "<!-- Updated 12-15-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 PSB HAYNZ7 KPIT\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK COATE Q436 REBBL SLT HAYNZ7 KPIT\" readonly>"; // CDR 36
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 VINSE DEMME5 KPIT\" readonly>"; // CDR 80
					break;
				case "RDU": // JFK-RDU // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK WAVEY EMJAY Q167 ZJAAY TAQLE3 KRDU\" readonly>"; // CDR PH
					break;
				case "SFO": // JFK-SFO // Updated 10-24-2025
					result += "<!-- Updated 10-24-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 10-24-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 DJB CPONE JOT J60 DBL J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR 60
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK GAYEL Q818 WOZEE DERLO HOCKE GRB GEP J70 ABR J32 LLC LEGGS BDEGA4 KSFO\" readonly>"; // CDR 95
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ J78 FAM J98 SGF ICT J28 MLF J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR 6F
					result += "<br/><br/>South via ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 LITTR TXK J42 ABI J50 ELP Q4 SPTFR DECAS J65 PMD AVE MAKRS SERFR SERFR4 KSFO\" readonly>";
					result += "<br/><br/>BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK COATE Q436 RAAKK Q438 RUBYY DABJU J36 BAE MCW J148 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR CW
					result += "<br/>BUM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 COLNS Q176 BUM J110 GCK J28 MLF J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR J6
					result += "<br/>HLC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 DANNR RAV J64 FWA WHETT DARCY EDENS LMN PWE HLC J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR 64
					result += "<br/>IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 RAMRD ARG IRW PNH RSK J58 ILC J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR BW
					result += "<br/>SGF<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ J78 FAM J98 SGF ICT J28 MLF J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR 6F
					result += "<br/>VHP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J110 GCK J28 MLF J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR ST
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAN SSM WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK GAYEL Q818 WOZEE Q917 SSM APUNY OGSIQ SWTHN IDA BAM J32 LLC LEGGS BDEGA4 KSFO\" readonly>"; // CDR 1S
					result += "<br/>CHICA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK GREKI JUDDS CAM BUGSY POLTY UBTIX BONAB CHICA AGLIN WILTN SWTHN IDA BAM J32 LLC LEGGS BDEGA4 KSFO\" readonly>"; // CDR 2C
					result += "<br/>GTH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 LITTR TXK BYP UKW HNKER TCC J76 FTI J58 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR G1
					// result += "<br/>ELP: <input style=\"width:75%\" value=\"KJFK RBV Q430 BYRDD J48 CSN FANPO Q40 NIOLA MCB LCH IAH J86 BLD J92 OAL INYOE DYAMD5 KSFO\" readonly>";
					// result += "<br/>FAM: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ J78 FAM J98 SGF ICT GCK J28 MLF KATTS OAL INYOE DYAMD5 KSFO\" readonly>";
					// result += "<br/>MCI WEST: <input style=\"width:75%\" value=\"KJFK RBV Q430 LARRI J110 AIR J80 MCI J80 MLF ILC RUMPS OAL INYOE DYAMD5 KSFO\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KJFK COATE LVZ SFK JHW SVM PMM OBK DSM OBH SNY CHE MTU DTA MVA MOD9 KSFO\" readonly>";
					break;
				case "SNA": // JFK-SNA // Updated 12-15-2025
					result += "<!-- Updated 12-15-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 12-15-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KJFK RBV Q430 AIR J80 MCI J24 SLN J102 ALS J44 RSK TOADD Q78 MARUE DSNEE6 KSNA\" readonly>";
					result += "<br/><br/>North/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK DEEZZ6 CANDR J60 DANNR RAV J64 FWA WHETT DARCY EDENS WELKY Q90 NAVJO TOADD Q78 MARUE DSNEE6 KSNA\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/>South/Mtn Wave Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ J78 FAM SGF TOTOE CIM J96 DRK HIMDU DSNEE6 KSNA\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK COATE Q436 RAAKK Q438 RUBYY DABJU J36 BAE MCW ONL J148 CYS EKR J100 BCE J60 BLD NATEE DSNEE6 KSNA\" readonly>";
					result += "<br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 SAAME J6 HVQ Q68 RAMRD ARG FSM IRW J78 DRK HIMDU DSNEE6 KSNA\" readonly>";
					result += "<br/><br/>MEX OBGIY WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KJFK RBV Q430 COPES Q75 GVE LYH COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J50 SSO J4 BXK EMLLD DSNEE6 KSNA\" readonly>";
					//result += "<br/><br/><b>Non RNAV</b>"; // TODDO
					break;
				/* Latin Dest */
				case "PUJ": // JFK-PUJ // Updated 08-22-2026
					result += "<!-- Updated 08-22-2026 P -->";
					// result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><br/>L455: <input style=\"width:75%\" value=\"KJFK SHIPP Y488 SAUCR L453 CERDA L464 SEBUG POKEG MDPC\" readonly>";
					result += "<br/><br/>East/L453<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KJFK SHIPP Y488 SAUCR L453 CERDA L464 SEBUG POKEG MDPC\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"\" readonly>";
					break;
			}
		break; // End of JFK

		case "LAS":
			switch(arvl) {
				case "CLT": // LAS-CLT // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 04-08-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J8 FTI MMB TUL J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC J197 HGO J24 HYS BUM PXV SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 SPS TXK J52 SUTTN IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DAAYE Q90 WELKY VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS RADYR2 BLH J169 TFD J50 SSO J4 FUZ ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>CLT NO FILPZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 ELP J50 ABI J4 FUZ UIM ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/>CLT NO JONZE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GUP J72 ABQ J6 IRW FSM MEMFS Q34 HITMN TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/>IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP Q162 AGGIY IRW FSM ARG J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 ELP J50 ABI J4 FUZ Q184 ARNNY FRDDO THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/>MGM 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 IAH J2 LCH J138 SJI Q56 CATLN MGMRY THRSR BESTT JONZE8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLAS HOOVR8 DVC J146 HBU J28 GCK J110 BUM J112 FAM CNG BNA J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // LAS-DCA // Updated 12-04-2026
					result += "<!-- Updated 12-04-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-01-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP Q162 MIRME MMB PER SGF J98 FAM J78 IIU Q108 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC J197 HGO J24 MCI J80 AIR J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM ARG HITMN Q34 SITTR TRUPS6 KDCA\" readonly>"; // Based on CDR BN
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR CYS J148 MCW J16 BAE J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>South via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 IAH J2 CEW ALLMA TEEEM Q109 PANDY SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>"; // CDR CE
					// result += "<br/><br/><input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC HBU J28 ICT SGF J98 FAM J78 HVQ TRUPS6 KDCA\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KLAS NIITZ4 HOCEE TBC J64 RSK J44 ALS J102 SLN J24 STL J8 IIU Q108 SITTR TRUPS6 KDCA\" readonly>";
					// result += "<br/><br/>North: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVV J60 JOT J30 LUISE FRDMM7 KDCA\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>BAE 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP RWF J34 BAE ZIINE Q186 WOOST J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>BAE 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP J82 FSD J16 BAE ZIINE Q186 WOOST J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>CEW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 IAH J2 CEW ALLMA TEEEM Q109 PANDY SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>GRB<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP ABR GRB FNT DJB J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>HITMN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM MEMFS Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>IIU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS PGS GUP FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>JOT 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC DVV J60 JOT ZIINE Q186 WOOST J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>JOT 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC PUB J64 HLC HTHWY LMN MZV JOT ZIINE Q186 WOOST J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>LEV EAST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 ELP MRF KOBLE DLF KINEY SLENA PSX HOODO BOWFN LEV SJI J2 CEW ALLMA TEEEM Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>LEV EAST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 ELP MRF KOBLE DLF KINEY SLENA PSX HOODO BOWFN LEV SJI Q56 CATLN FRDDO NOKIE TWINS PANDY SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>MCI<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC LAA J102 SLN J24 STL ENL IIU Q108 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>MGM 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 ELP J50 ABI J4 FUZ Q184 ARNNY FRDDO KBLER KELLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>MGM 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 IAH J2 LCH J138 SJI Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>MGM 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 IAH J2 LCH J138 SJI Q56 CATLN FRDDO NOKIE TWINS BLAAN Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>OBK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR BFF J94 ONL FOD DBQ OBK ZIINE Q186 WOOST J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>PXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>SPI<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC LAA J102 SLN J24 MCI J80 SPI IIU Q108 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>VHP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC LAA J102 SLN J24 MCI J80 VHP APE J30 LUISE FRDMM7 KDCA\" readonly>";
					result += "<br/>VLKNN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 ELP J50 ABI J4 FUZ UIM ELD IZAAC Q30 VLKNN THRSR KBLER KELLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					break;
				case "DFW": // LAS-DFW // Updated 12-04-2026
					result += "<!-- Updated 12-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR TAHIB Q130 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 ELP J50 INK GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/>SW Arrival: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLAS BAVPE J72 TXO UKW8 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BGTOE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 ELP FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW BOOVE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GUP J72 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW VKTRY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GUP J72 ABQ J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					break;
				case "JFK": // LAS-JFK // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 11-22-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC J146 GIJ J554 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR BFF J94 ONL J148 MCW J16 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM MEMFS Q34 SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>North via RAP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP RWF J34 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>"; // CDR B1
					result += "<br/>South via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 IAH J2 CEW ALLMA TEEEM Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>"; // CDR CE
					result += "<br/><br/>BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP RWF J34 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>BNA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM MEMFS Q34 SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>IIU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J8 FTI MMB PER SGF J98 FAM J78 IIU Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC DVV J60 JOT ELX SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					// result += "<br/><span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS HOOVR8 PGS GUP FTI MMB PER SGF J98 FAM J78 IIU Q108 SIE CAMRN5 KJFK\" readonly>"; // Based on CDR LV
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>BAE 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP RWF J34 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>BAE 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP J82 FSD J16 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN AGLIN EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY ISN GFK AGLIN BURWA TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN AGLIN EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY ISN GFK AGLIN POLTY BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN AGLIN EAST 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY ISN GFK AGLIN CHICA JUNIS POLTY BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN GERTY EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY GGW HML GERTY BURWA TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN GERTY EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY GGW HML GERTY POLTY BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN GERTY EAST 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY GGW HML GERTY CHICA JUNIS POLTY BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN NOTAP EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW MOTLY KINGZ NOTAP TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN NOTAP EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW MOTLY KINGZ NOTAP KAPUX TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN NOTAP EAST 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW MOTLY KINGZ NOTAP RADEN BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP LORAH DAYYY RUBKI SIKBO AHPAH HANKK Q140 MEMMS PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP LORAH DAYYY RUBKI SIKBO TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP LORAH DAYYY RUBKI KENLU TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 4<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP LORAH DAYYY RUBKI SIKBO OLABA SSENA BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN STNRD EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY MLS BOWIS FENOK STNRD KAPUX TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN STNRD EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY MLS BOWIS FENOK STNRD POLTY BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN ULUTO EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP TTAIL NIWRA VURLY ULUTO KAPUX TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN ULUTO EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP TTAIL NIWRA VURLY ULUTO POLTY BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN ULUTO EAST 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY MLS WILTN NIWRA VURLY ULUTO KAPUX TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN ULUTO EAST 4<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC BOY MLS WILTN NIWRA VURLY ULUTO POLTY BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 IAH J2 CEW ALLMA TEEEM Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>GRB<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP ABR GRB HOCKE Q935 HANKK Q140 MEMMS PUCKY1 KJFK\" readonly>";
					result += "<br/>HITMN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM MEMFS Q34 SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>IIU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS PGS GUP FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC DVV J60 JOT ELX SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>JOT 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC PUB J64 HLC PWE LMN MZV JOT ELX SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>LEV EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 ELP MRF KOBLE DLF KINEY SLENA PSX HOODO BOWFN LEV SJI J2 CEW ALLMA TEEEM Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>LEV EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 ELP MRF KOBLE DLF KINEY SLENA PSX HOODO BOWFN LEV SJI Q56 CATLN FRDDO NOKIE TWINS PANDY Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC LAA J102 SLN J24 MCI J80 VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>MGM 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 IAH J2 LCH J138 SJI Q56 CATLN Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>MGM 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 IAH J2 LCH J138 SJI Q56 CATLN FRDDO NOKIE TWINS PANDY Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>OBK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR CYS J148 MCW J16 BAE J34 VIO J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>PXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP FTI EZEEE MMB PER SGF J98 FAM J78 PXV ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>ROD<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM ARG PXV ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>SPI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC LAA J102 SLN J24 MCI J80 VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>VHP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC LAA J102 SLN J24 MCI J80 VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>VLKNN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS INW J86 ELP J50 ABI J4 FUZ UIM ELD IZAAC Q30 VLKNN THRSR HRTWL Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					break;
				case "LAX": // LAS-LAX // Updated 06-17-2025
					result += "<!-- Updated 06-17-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS RADYR2 BLAQQ SHTNR ANJLL4 KLAX\" readonly>";
					result += "<br/><b style=\"color:orange\">Max FL280 for all flights from L30 to SCT Tracon, see <a href=\"https://laartcc.org/document/required-internal-routes\" target=\"_blank\">ZLA Required Routes<\/a> Section 5.4<\/b>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS JOHKR5 KENNO CABAB Q164 NTELL BURGL IRNMN2 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS RADYR2 LVELL TNP SEAVU2 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS HEC BASET5 KLAX\" readonly>";
					break;
				case "MIA": // LAS-MIA // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-26-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 TXO GTH FUZ J58 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					// KLAS NIITZ4 SSKEE GUP ABQ LBB KF15C KH06G LEV Y290 DOWRY FROGZ5 KMIA
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 TXO GTH FUZ J58 AEX J50 CEW J2 DEFUN FROGZ5 KMIA\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP Q162 AGGIY IRW J14 VUZ HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 FST KH03Y CRP PEGLG ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLAS PGS J72 ABQ J15 CNX ABI J50 LFK LEV Y290 BAGGS RSW PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // LAS-ORD // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-02-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC J197 HGO J24 SLN J96 IRK SHAIN2 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/>South/ZDV Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP CIM GCK J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>South via IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>";
					// result += "<br/><br/>ORD BDF 1: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS PGS J128 HBU J146 GLD PWE IRK BDF8 KORD\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>ORD JVL 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS PGS GUP J96 CIM SLN IRK BENKY6 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS GUP J72 ABQ J6 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS VERKN LARVE EKR BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/>ORD NO BENKY CHPMN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS VERKN LARVE EKR BFF J94 ONL J114 GEP DLL MSN JAKSA MOOPS FYTTE FYTTE7 KORD\" readonly>";
					result += "<br/>ORD NO BENKY FYTTE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS VERKN LARVE EKR BFF J94 ONL J114 GEP TVC WYNDE3 KORD\" readonly>";
					break;
				case "PHL": // LAS-PHL // Updated 09-15-2025
					result += "<!-- Updated 09-15-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-15-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC J197 HGO J24 MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 TUKRR DVC DVV J60 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR J1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>"; // CDR LV
					result += "<br/><br/>North via RAP/RWF<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP RWF J34 DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR B1
					result += "<br/>South via ABQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM MEMFS Q34 GVE PAATS4 KPHL\" readonly>"; // CDR BN
					result += "<br/><br/>ABR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS GIDGT4 VERKN LARVE EKR MBW RAP ABR GRB FNT DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR GR
					result += "<br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE INW J86 IAH J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR CE
					result += "<br/>IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLAS NIITZ4 SSKEE GUP J72 ABQ J6 IRW FSM ARG PXV ROD J152 JST BOJID4 KPHL\" readonly>"; // CDR RD
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS PGS J72 GUP FTI EZEEE ICT J26 MCI J80 VHP ROD EWC PSB BUNTS3 KPHL\" readonly>";
					break;
				case "PHX": // LAS-PHX // Updated 09-27-2026
					result += "<!-- Updated 09-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS RASLR3 ZAYNE WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLAS RADYR2 LVELL BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLAS BLD COYOT5 KPHX\" readonly>";
					break;
				case "PSP": // LAS-PSP // Updated 09-22-2025
					result += "<!-- Updated 09-22-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS RADYR2 BLAQQ ZELMA RDBUL1 KPSP\" readonly>";
					result += "<br/><b>For all route restrictions, see <a href=\"https://laartcc.org/document/required-internal-routes\" target=\"_blank\">ZLA Required Routes<\/a> Section 5.4<\/b>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS MCCRN8 TNP CLOWD CLOWD1 KPSP\" readonly>";
					break;
				case "SAN": // LAS-SAN // Updated 09-22-2025
					result += "<!-- 09-22-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS RAYDR2 LVELL LUCKI1 KSAN\" readonly>";
					result += "<br/><b style=\"color:orange\">Max FL280 for all flights from L30 to SCT Tracon, see <a href=\"https://laartcc.org/document/required-internal-routes\" target=\"_blank\">ZLA Required Routes<\/a> Section 5.4<\/b>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAS MCCRN8 TNP BARET5 KSAN\" readonly>";
					break;
			}
		break; // End of LAS

		case "LAW":
			switch(arvl) {
				case "DFW": // LAW-DFW // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Div Recovery (Avg FL210):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAW VKTRY VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLAW UKW UKW8 KDFW\" readonly>";
					break;
			}
		break; // End of LAW

		case "LAX":
			result = lax_departures(arvl, tail, ac_type, result);
		break; // End of LAX

		case "LBB":
			switch(arvl) {
				case "DFW": // LBB-DFW // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLBB HNKER VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLBB GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLBB UKW UKW8 KDFW\" readonly>";
					break;
			}
		break; // End of LBB

// LCH skipped

		case "LEX":
			switch(arvl) {
				case "CLT": // LEX-CLT // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL270):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLEX SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLEX HYK TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLEX HMV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // LEX-DFW // Updated 12-24-2026
					result += "<!-- Updated 12-24-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 12-24-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLEX CLEGG IIU BWG SOPIE Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLEX CLEGG IIU J78 FAM RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLEX CLEGG IIU Q139 HITMN SQS YUYUN BEREE3 KDFW\" readonly>";
					break;
			}
		break; // End of LEX

		case "LGA":
			switch(arvl) {
				case "ATL": // LGA-ATL // Updated 12-11-2025
					result += "<!-- Updated 12-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK OZZZI2 KATL\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ HLRRY ONDRE1 KATL\" readonly>"; // CDR J6
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 MRPIT CEELY Q172 YUTEE SKWKR JJEDI4 KATL\" readonly>"; // CDR KA
					result += "<br/><br/>North/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA ZIMMZ Q42 MIKYG Q480 AIR HVQ HLRRY ONDRE1 KATL\" readonly>"; // CDR 80
					break;
				case "BGR": // LGA-BGR // Updated 12-07-2025
					result += "<!-- Updated 12-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (FL180+):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA MERIT HFD PUT BOS KBGR\" readonly>";
					result += "<br/><br/>FL110-170<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA BDR V487 CAM CON AUG KBGR\" readonly>"; // CDR PL
					result += "<br/>TEC (Max FL100)<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA BDR HFD CLOWW KBGR\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA BDR V487 CAM CON AUG KBGR\" readonly>"; // CDR PL
					break;
				case "BNA": // LGA-BNA // Updated 12-19-2025
					result += "<!-- Updated 12-19-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ Q68 YOCKY CUTRR PASLY5 KBNA\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA ZIMMZ Q42 MIKYG Q480 AIR J80 CREEP MOSEY LOONE RYYMN4 KBNA\" readonly>"; // CDR 80
					result += "<br/>South/ZID Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 CSN FANPO Q40 ALEAN EDDDY SWFFT3 KBNA\" readonly>"; // CDR 48
					result += "<br/><br/>North via JHW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA COATE Q436 HERBA JHW DJB ROD MOSEY LOONE RYYMN4 KBNA\" readonly>"; // CDR 36
					result += "<br/>South via IRQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR SWFFT3 KBNA\" readonly>"; // CDR D1
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR SWFFT3 KBNA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE T303 LEEAH T315 DBRAH KBNA\" readonly>";
					break;
				case "BOS": // LGA-BOS // Updated 12-19-2025
					result += "<!-- Updated 12-19-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA MERIT ROBUC3 KBOS\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y487 ISLES ACK FERNZ OOSHN5 KBOS\" readonly>"; // CDR SH
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA GAYEL J95 STOMP HNK PONCT JFUND2 KBOS\" readonly>"; // CDR 95
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KLGA MERIT HFD KBOS\"; readonly>";
					break;
				case "BUF": // LGA-BUF // Updated 08-10-2026
					result += "<!-- Updated 10-24-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA NEION Q232 STUBN BENEE KBUF\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA GAYEL J95 CFB KBUF\" readonly>"; // CDR 95
					result += "<br/>North via SYR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA GREKI JUDDS Q822 GONZZ ROC EHMAN KBUF\" readonly>"; // Based on GREKI_3
					break;
				case "CLT": // LGA-CLT // Updated 12-26-2026
					result += "<!-- Updated 12-26-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA BIGGY Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR COUPN CHSLY9 KCLT\" readonly>"; // Based on CDR 80
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y488 STERN Y493 TUBBS DIZNY Y436 PITRW STOCR7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLGA LANNA J48 MOL LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DCA": // LGA-DCA // Updated 10-18-2026
					result += "<!-- Updated 10-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA BIGGY Q75 MXE CLIPR3 KDCA\" readonly>"; // CDR PH
					// result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA COATE LAAYK T212 SEG T291 HAR BAL KDCA\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE T303 ATR LAFLN DEALE3 KDCA\" readonly>"; // CDR WH
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA SHIPP LINND AZEZU ZIBUT AR9 ORF HPW WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/>SERMN SOUTH (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA JFK T303 LEEAH T315 CHOPS T320 VAALI CAPKO KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE BAL KDCA\" readonly>";
					break;
				case "DFW": // LGA-DFW // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 COLNS Q176 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR B7
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 CSN FANPO Q40 ALEAN Q66 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 48
					result += "<br/><br/>North via JHW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA COATE Q436 HERBA JHW Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR 36
					result += "<br/>SE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR CQ
					result += "<br/><br/>South via MGM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY MERDN YUYUN BEREE3 KDFW\" readonly>"; // CDR D1
					// result += "<br/><br/>North: <input style=\"width:75%\" value=\"KLGA ZIMMZ Q42 MIKYG Q480 AIR J110 STL RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					// result += "<br/>South: <input style=\"width:75%\" value=\"KLGA LANNA J48 CSN FANPO Q40 BFOLO IGB SQS YUYUN BEREE3 KDFW\" readonly>"; // CDR CQ
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY MERDN YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/>NO J6 1: <input style=\"width:75%\" value=\"KLGA LANNA J48 CSN FANPO Q40 ALEAN VXV J46 SOPIE Q68 LITTR MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					// result += "<br/>SEEVR 1: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ Q68 RAMRD IZAAC YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ J78 PXV J131 LIT WILBR9 KDFW\" readonly>";
					break;
				case "DJT": // LGA-DJT // Updated 11-07-2026
					result += "<!-- Updated 11-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR EARZZ Q131 WAALT Y289 DULEE CLMNT3 KDJT\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR PAACK Q97 KENLL CPTAN4 KDJT\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA BIGGY Q75 ENEME VUUDU3 KDJT\" readonly>"; // CDR TA
					result += "<br/><br/>Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y488 STERN Y493 BAHAA DULEE CLMNT3 KDJT\" readonly>"; // CDR AZ
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK GOWBE BURGG QUIWE Q93 KENLL CPTAN4 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA BIGGY Q75 ENEME VUUDU3 KDJT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "FLL": // LGA-FLL // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR KOOKI Q161 CHIEZ Y291 MAJIK CUUDA3 KFLL\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR PAACK Q97 PRMUS CUUDA3 KFLL\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA BIGGY Q75 ENEME TEEKY4 KFLL\" readonly>"; // CDR TA
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y488 STERN Y493 JENKS MAJIK CUUDA3 KFLL\" readonly>"; // CDR AZ
					result += "<br/>West via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ Q147 BURGG ENEME TEEKY4 KFLL\" readonly>"; // CDR J6
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK GOWBE BURGG QUIWE Q93 PRMUS CUUDA3 KFLL\" readonly>";
					// result += "<br/><br/><b>Non RNAV:</b>"; // TODDO
					break;
				case "MCO": // LGA-MCO // Updated 05-12-2026
					result += "<!-- Updated 05-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR EARZZ Q131 WAALT Y289 BAHAA HIBAC ALYNA4 KMCO\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR Q85 LPERD SNFLD3 KMCO\" readonly>"; // CDR PH
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA BIGGY Q75 GSO Q83 ROYCO Q85 LPERD SNFLD3 KMCO\" readonly>"; // CDR SA
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y488 STERN Y493 BAHAA HIBAC ALYNA4 KMCO\" readonly>"; // CDR AZ
					result += "<br/>West via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ Q147 BURGG WHYYT GRNCH5 KMCO\" readonly>"; // CDR J6
					result += "<br/><br/>ATLANTIC SOUTH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y488 STERN Y493 BAHAA HIBAC ALYNA4 KMCO\" readonly>"; // CDR AZ
					result += "<br/>NE TO FL VIA J48 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK GOWBE BURGG QUIWE Q93 GIPPL Q85 LPERD SNFLD3 KMCO\" readonly>";
					// result += "<br/>VACAPES SOUTH 1: <input style=\"width:75%\" value=\"KLGA WAVEY EMJAY CORNE ECG PRONI WAALT Y289 BAHAA HIBAC ALYNA4 KMCO\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KLGA SBJ PTW J48 MOL FLASK ODF MCN OTK LEESE3 KMCO\" readonly>";
					break;
				case "MIA": // LGA-MIA // Updated 12-12-2025
					result += "<!-- Updated 12-12-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR BGBRD Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR WH
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR PAACK Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR TR
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA BIGGY Q75 GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR SA
					result += "<br/><br/>EAST/WATRS<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y488 STERN Y493 JENKS HOAGG BNFSH3 KMIA\" readonly>"; // CDR AZ
					result += "<br/>West via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 6A
					result += "<br/><br/>ATL SOUTH: <input style=\"width:75%\" value=\"KLGA JFK SHIPP Y488 OHRYN AZEZU CROAK METZZ OOONN WHOOS WEAKK JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>NE TO FL J48<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>VACAPES S: <input style=\"width:75%\" value=\"KLGA WAVEY EMJAY CORNE ECG WEAKK JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR PAACK Q97 KENLL OMN ANNEY4 KMIA\" readonly>";
					break;
				case "MSY": // LGA-MSY // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA LANNA J48 CSN FANPO Q40 NIOLA MERDN TRSSH2 KMSY\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA COATE Q436 HERBA JHW Q29 MEMFS SQS J35 MCB TRSSH2 KMSY\" readonly>"; // Based on CDR 36
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 GUILD Q64 SJI MNSTR2 KMSY\" readonly>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI MNSTR2 KMSY\" readonly>";
					break;
				case "ORD": // LGA-ORD // Updated 06-27-2025
					result += "<!-- Updated 06-27-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA COATE Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 EYTEE J149 FWA WATSN4 KORD\" readonly>"; // CDR X6
					result += "<br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA GREKI JUDDS CAM NOVON KENPA GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR GS
					result += "<br/><br/>NY DUCT NORTH (FL 160 to SLT): <input style=\"width:75%\" value=\"KLGA ELIOT V39 ETX V30 SEG V170 SLT RAAKK Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>NY DUCT WEST (FL220 to PSB): <span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA NEION Q232 DARBO J49 PSB J60 DJB NOLNN Q62 WATSN WATSN4 KORD\" readonly>"; // CDR NE
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA NEWEL J60 DJB KORD\" readonly>";
					break;
				case "PWM": // LGA-PWM // Updated 07-23-2026
					result += "<!-- Updated 07-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA GREKI JUDDS CAM CDOGG4 KPWM\" readonly>"; // CDR PH
					result += "<br/><b>Careful with ferry fuel- usually given a shortcut before CAM<\/b>";
					break;
				case "RDU": // LGA-RDU // Updated 07-05-2026
					result += "<!-- Updated 07-05-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA WHITE Q409 VILLS NALES Q141 HOUKY TAQLE3 KRDU\" readonly>"; // CDR PH
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FRIKY ALDAN4 KRDU\" readonly>"; // CDR 48
					result += "<br/><br/>SERMN SOUTH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA JFK T303 LEEAH T315 TAPPA HOUKY TAQLE3 KRDU\" readonly>"; // CDR SR
					break;
				case "RSW": // LGA-RSW // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA BIGGY Q75 SLOJO Q103 CYNTA SHFTY6 KRSW\" readonly>"; // CDR PH
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR EARZZ Q131 WAALT Y289 BAHAA HIBAC SHFTY6 KRSW\" readonly>"; // CDR AR
					result += "<br/>West via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ SPAYD VXV THRSR HONID Q81 NICKI PLYER TYNEE4 KRSW\" readonly>"; // CDR 6A
					break;
				case "SRQ": // LGA-SRQ // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA BIGGY Q75 SLOJO Q103 PUPYY KYYUU LUBBR4 KSRQ\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 PUPYY KYYUU LUBBR4 KSRQ\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK COREX SPA KYYUU LUBBR4 KSRQ\" readonly>"; // CDR 48
					break;
				case "TPA": // LGA-TPA // Updated 12-08-2025
					result += "<!-- Updated 12-08-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLGA BIGGY Q75 TEUFL BAAMF DADES2 KTPA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 PUPYY BAAMF DADES2 KTPA\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK COREX SPA BAAMF DADES2 KTPA\" readonly>"; // CDR 48
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA WHITE Q409 CRPLR EARZZ Q131 WAALT Y289 BAHAA HIBAC DADES2 KTPA\" readonly>";
					result += "<br/>West via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ SPAYD VXV THRSR HONID MAATY5 KTPA\" readonly>"; // CDR 6A
					result += "<br/><br/>NE TO FL J48<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA LANNA J48 MOL FLASK COREX SPA BAAMF DADES2 KTPA\" readonly>"; // CDR 48
					result += "<br/>NE TO FL J6<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLGA PARKE J6 HVQ SPAYD VXV THRSR HONID MAATY5 KTPA\" readonly>"; // CDR 6A
					result += "<br/>NE TO FL J64<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA NEWEL J60 DANNR RAV J64 BURNI TYROO QUARM AIR HVQ SPAYD VXV THRSR HONID MAATY5 KTPA\" readonly>"; // CDR 64
					result += "<br/>NE TO FL Q480<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLGA ZIMMZ Q42 MIKYG Q480 AIR HVQ SPAYD VXV THRSR HONID MAATY5 KTPA\" readonly>"; // CDR 8T
					break;
			}
		break; // End of LGA

		case "LIT":
			switch(arvl) {
				case "CLT": // LIT-CLT // Updated 11-23-2025
					result += "<!-- Updated 11-23-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLIT MICKE BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KLIT LIT J137 FAM PXV KI45O SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLIT MICKE SQS VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KLIT LIT \" readonly>";
					break;
				case "DFW": // LIT-DFW // Updated 05-24-2026
					result += "<!-- Updated 05-24-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\";>Fkeys defaults to LIT LESME.. and I'm not sure why</b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLIT LIT RZC KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLIT WASKO CISAR EIC WHINY BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KLIT LIT FINGR9 KDFW\" readonly>";
					break;
			}
		break; // End of LIT

// LNK skipped

		case "LRD":
			switch(arvl) {
				case "DFW": // LRD-DFW // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-31-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KLRD KAHAN SAT J23 SPURS GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLRD CRP PSX TNV STUFT WHINY4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KLRD RSG SJT GEEKY SOCKK4 KDFW\" readonly>";
					break;

			}
		break; // End of LRD

		case "MAF":
			switch(arvl) {
				case "DFW": // MAF-DFW // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Dvsn Recovery (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMAF GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMAF ABI UKW UKW8 KDFW\" readonly>";
					break;
			}
		break; // End of MAF

		case "MCI":
			switch(arvl) {
				case "CLT": // MCI-CLT // Updated 05-13-2026
					result += "<!-- Updated 05-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI LAKES5 COU FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><b style=\"color:orange\">Careful about crossing in and out of ZID/ZME jagged border in Kentucky</b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI LAKES5 FRANC STL SAM SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 BUM RZC LIT J14 VUZ THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI LAKES5 SPI TILMN FLM TAFTT PARQR7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMCI STL J45 BNA J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // MCI-DCA // Updated 12-06-2026
					result += "<!-- Updated 12-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI LAKES5 SPI J80 VHP ROD APE J30 BUCKO FRDMM7 KDCA\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KMCI LAKES5 COU STL J24 VHP J80 BOWRR LUISE FRDMM7 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI ROYAL2 TONCE DSM J144 DBQ BAE J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 SGF TWITS Q36 HITMN Q34 SITTR TRUPS6 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "DFW": // MCI-DFW // Updated 05-13-2026
					result += "<!-- Updated 05-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI RACER8 DOSOA TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 BUM RZC FSM KOMMA RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI WLDCT6 ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>West via PNH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCI WLDCT6 SLN GCK PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI TUL UKW8 KDFW\" readonly>";
					break;
				case "MIA": // MCI-MIA // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-31-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMCI RACER8 SGF Q116 MEMFS LDK ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 SGF LIT MCB HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI LAKES5 COU PXV KI45O SWAPP Q79 THRSR HONID FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMCI RACER8 SGF MEM MGM ACORI BULZI NICKI BITNY PIE PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // MCI-ORD // Updated 05-13-2026
					result += "<!-- Updated 05-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI ROYAL2 BODYN LOAMY BENKY6 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI ROYAL2 TONCE DSM J144 DBQ BHAWK FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCI LAKES5 COU WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI SPI JOT KORD\" readonly>";
					break;
				case "PHX": // MCI-PHX // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-31-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMCI WLDCT6 SLN J18 GCK CIM ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI WLDCT6 SLN J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 DOSOA J25 TUL J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via ONL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI CHIEF9 STJ OVR J151 ONL Q122 KURSE OCS J107 URNUW J11 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 DOSOA TUL ADM ABI J66 EWM PINNG PINNG1 KPHX\" readonly>";
					// result += "<br/><br/>EAGUL 1: <input style=\"width:75%\" value=\"KMCI WLDCT6 SLN GCK J18 FTI J104 ONM DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/>EAGUL 2: <input style=\"width:75%\" value=\"KMCI WLDCT6 SLN GCK J110 RSK FLG DUTEY MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI CHIEF8 STJ PWE MCK J44 FQF J10 RSK GUP BUNTR3 KPHX\" readonly>";
					break;
				case "PHL": // MCI-PHL // Updated 09-21-2025
					result += "<!-- Updated 09-21-2025 P -->"
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCI LAKES5 SPI J80 AIR JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI ROYAL2 BODYN JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 BUM J112 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/><br/>BNA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 BUM RZC ARG J46 BNA SWAPP Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>IIU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 BUM J112 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>VUZ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCI RACER8 DOSOA J25 TUL LIT J14 YAALL VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					break; 
			}
		break; // End of MCI

		case "MCO":
			switch(arvl) {
				case "CLT": // MCO-CLT // Updated 02-25-2026
					result += "<!-- Updated 02-25-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP CHECR STOCR7 KCLT\" readonly>"; // CDR V0
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 LENDS GRUBR SEELO OGGRE PITRW STOCR7 KCLT\" readonly>"; // CDR M0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS WILON CAMJO TWINS PONZE BANKR8 KCLT\" readonly>"; // CDR R2
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO OMN CRG SAV CHS FLO RASLN1 KCLT\" readonly>";
					break;
					break;
				case "DCA": // MCO-DCA // Updated 11-14-2025
					result += "<!-- Updated 11-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Routes:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO MZULO3 LENDS GRUBR Y299 SEELO GARIC RANAY TANJA WAVES CAPSS4 KDCA\" readonly>"; // CDR M0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q87 RAYVO Q113 AARNN WAVES CAPSS4 KDCA\" readonly>"; // CDR V0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS BRUTS Q118 THRSR BOBBD TONIO Q34 SITTR TRUPS6 KDCA\" readonly>"; // CDR R3
					result += "<br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 ETECK PELCN ROWSY Y494 SILLY LYNUS B24 DASHA ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/><br/>FL TO NE 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q87 RAYVO Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>FL TO NE 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS BRUTS Q118 THRSR BOBBD TONIO Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>FL TO NE 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 LENDS OGGRE PITRW SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					break;
				case "DFW": // MCO-DFW // Updated 12-22-2025
					result += "<!-- Updated 12-22-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO OSPRY1 REMIS Y280 REDFN Q105 HRV J58 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR G1
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS PATOY Q116 JAWJA CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR R0
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS PATOY Q116 VLKNN YAALL J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 REMIS Y280 LEV KCEEE TKNIQ MOLLR IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North Dptr<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO JEEMY4 PAINN SHRKS AMG MCN VLKNN YAALL J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 CIGAR DTSCK ALGAE PEGLG MUSYL VUH IAH CRIED BEREE3 KDFW\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KMCO GUANO MATEO TAY SZW CEW J50 AEX YEAGR4 KDFW\" readonly>";
					break;
				case "LAX": // MCO-LAX // Updated 05-11-2026
					result += "<!-- Updated 05-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO OSPRY1 REMIS Y280 LEV J86 ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // CDR G0
					result += "<br/><b>If Jackal sua active:  ..  SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS PATOY Q116 JAWJA CABLO DEFUN CEW J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // CDR R0
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS PATOY Q116 VLKNN LIT J6 DRK GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 REMIS Y280 LEV KCEEE VUH SAT J138 FST J86 ELP J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>Full OW/SAT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 CIGAR M215 SNOMN KELPP MUSYL PSX SAT J138 FST J86 ELP J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>Full OW/CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 CIGAR M215 SNOMN ALGAE PEGLG CRP KH87A FST J2 ELP J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					break;
				case "LGA": // MCO-LGA // Updated 05-11-2026
					result += "<!-- Updated 05-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q87 HURTS PROUD2 KLGA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 LENDS GRUBR Y299 SEELO GARIC Q107 HURTS PROUD2 KLGA\" readonly>"; // CDR M0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS WILON CAMJO Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR R2
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 LENDS OGGRE PITRW LCAPE Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR M2
					result += "<br/><br/>FL TO NE 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q87 HURTS PROUD2 KLGA\" readonly>";
					result += "<br/>FL TO NE 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO JEEMY4 PAINN SHRKS Q77 WIGVO IRQ BURGG HURTS PROUD2 KLGA\" readonly>";
					result += "<br/>FL TO NE 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 LENDS OGGRE PITRW LCAPE Q87 HURTS PROUD2 KLGA\" readonly>";
					break;
				case "MIA": // MCO-MIA // Updated 01-31-2026
					result += "<!-- Updated 01-31-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO DDANY3 DDANY CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO FSHUN4 PLUMR SABEE FROGZ5 KMIA\" readonly>";
					result += "<br/><b>Avoids FCA 17,18,19,20</b>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO TRV ANNEY4 KMIA\" readonly>";
					break;
				case "ORD": // MCO-ORD // Updated 05-11-2026
					result += "<!-- Updated 05-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS BRUTS Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR R0
					result += "<br/><b>Anything other than route above will flag as Mandatory Route violation<\/b>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q69 GURGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS PATOY Q116 JAWJA CABLO ACORI MGM JILLS Q128 MUDHO ARG FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 LENDS GRUBR Y299 SEELO OGGRE Y436 DEDDY CAE BENBY Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West/Gulf<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 REMIS Y280 REDFN Q105 HRV MCB J35 SQS ARG FTZ SHAIN2 KORD\" readonly>";
					break;
				case "PHL": // MCO-PHL // Updated 02-06-2026
					result += "<!-- Updated 02-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO MZULO3 ETECK PELCN Y309 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>"; // CDR M0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q87 JROSS Q135 RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>"; // CDR V0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS WILON CAMJO Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR R2
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 ETECK AR18 ROWSY Y494 SILLY LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q69 GURGE Q93 BENBY KONGO Q71 EMNEM JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>FL TO NE 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO FATHE4 VIYAP Q87 ALWZZ OGRAE Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>FL TO NE 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO JEEMY4 PAINN SHRKS Q77 WIGVO IRQ BURGG Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>FL TO NE 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO MZULO3 LENDS OGGRE PITRW JOHAR Q109 DFENC SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					break;
				case "PHX": // MCO-PHX // Updated 05-08-2026
					result += "<!-- Updated 05-08-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMCO OSPRY1 REMIS Y280 LEV J86 ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR G0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS PATOY Q116 JAWJA CABLO DEFUN J2 IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR R0
					result += "<br/><b>Coastal Wx: ..<\/b> <input style=\"width:22em\" value=\"J2 CEW MCB CLL Q4 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO RDSOX1 JFRYS PATOY Q116 VLKNN YAALL J14 PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><b>East Coast:<\/b> <input style=\"width:26em\" value=\"KMCO JEEMY4 PAINN SHRKS Q89 YANTI LGC YAALL J14\" readonly><b> ..<\/b>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 REMIS Y280 LEV KCEEE VUH SAT J138 FST J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>Full OW/SAT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 CIGAR M215 SNOMN KELPP MUSYL PSX SAT J138 FST J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>Full OW/CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMCO OSPRY1 CIGAR M215 SNOMN ALGAE PEGLG CRP KH87A FST J2 ELP DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMCO GUANO MATEO TAY SZW CEW MCB UIM TXO ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of MCO

		case "MDT":
			switch(arvl) {
				case "BOS": // MDT-BOS // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Max FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMDT GAAPP KIACK HNK PONCT JFUND2 KBOS\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMDT SAX MERIT ROBUC3 KBOS\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMDT ETX HUO IGN BAF KBOS\" readonly>";
					break;
				case "CLT": // MDT-CLT // Updated 05-01-2026
					result += "<!-- Updated 05-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-11-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMDT VINNY EMI GVE AIROW CHSLY9 KCLT\" readonly>";
					// TODO East rte
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMDT HAR JST AIR LNDIZ PARQR7 KCLT\" readonly>";
					// KMDT SCAPE HGR MGW PSK KCLT // wx rrte 05-20-2026
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMDT LRP SACRI Q75 GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DFW": // MDT-DFW // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-01-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMDT GRAMO HYPER J6 HVQ Q68 LITTR MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMDT VINSE J110 STL J8 SGF FSM KOMMA RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMDT LRP EMI J48 CSN FANPO Q40 MISLE MLU YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMDT AIR CVG PXV J131 LIT FINGR9 KDFW\" readonly>";
					break;
				case "ORD": // MDT-ORD // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMDT HAR V33 MCMAN Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMDT SLT DKK FNT WYNDE3 KORD\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMDT MRB J6 COLNS Q176 HNN HEVAN BONNT VEECK5 KORD\" readonly>";
					break;
				case "PHL": // MDT-PHL // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					result += "<br/><br/><b>Div Recovery:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMDT LRP BUNTS3 KPHL\" readonly>";
					break;
			}
		break; // End of MDT

		case "MEM":
			switch(arvl) {
				case "CLT": // MEM-CLT // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL330):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMEM GOETZ7 DIYAB HCH TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM BBKNG7 KERMI VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM GOETZ7 DIYAB BNA TONIO WILUM PARQR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMEM ELVIS4 EONEE BNA J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // MEM-DCA // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KMEM GOETZ7 DIYAB DITZL Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMEM CRSON7 HUMMS PXV J78 HVQ TRUPS6 KDCA\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMEM GMBUD7 JADET VUZ CVC YUTEE Q172 CEELY Q113 AARNN WAVES CAPSS3 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KMEM ELVIS4 EONEE BNA LOZ BKW GVE KDCA\" readonly>";
					break;
				case "DFW": // MEM-DFW // Updated 02-18-2026
					result += "<!-- Updated 02-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMEM CHLDR5 ANSWA MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM NIKEI5 INAYO ECIGE FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM PIEPE6 IBUFY MLU YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMEM ELVIS4 WONEE GEEYY J66 LIT WILBR9 KDFW\" readonly>";
					break;
				case "MIA": // MEM-MIA // Updated 07-17-2025
					result += "<!-- Updated 07-17-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 04-17-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KMEM BBKNG7 KERMI MGMRY ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM BBKNG7 KERMI BEATS J66 RMG THRSR HESPI Q89 PRMUS DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM PIEPE6 IBUFY MCB HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // MEM-ORD // Updated 07-17-2025
					result += "<!-- Updated 07-17-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KMEM JTEEE5 ODATE FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>West: <input style=\"width:75%\"; value=\"KMEM NIKEI5 INAYO SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KMEM ELVIS4 NTWOO FAM FTZ BDF9 KORD\" readonly>";
					break;
				case "PHL": // MEM-PHL // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KMEM GOETZ7 DIYAB DITZL Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM CRSON7 HUMMS PXV ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>South: <input style=\"width:75%\"; value=\"KMEM PIEPE6 IBUFY CBM VUZ TEMPO TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					break;
				case "PHX": // MEM-PHX // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 05-06-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KMEM DUCKZ5 HELAR FSM IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM ZUMIT5 FOXOM RZC PER TOTOE Q176 CIM ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM CHLDR5 ANSWA LIT J131 FUZ J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North via GCK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMEM HOTRD5 TOMKE SGF ICT J28 GCK J110 ALS J102 GUP EAGUL6 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KMEM ELVIS4 WONEE IRW PNH TCC ABQ ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of MEM

		case "MFE":
			switch(arvl) {
				case "DFW": // MFE-DFW // Updated 09-30-2025
					result += "<!-- Updated 09-30-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMFE ELIZA V17 LRD J21 SAT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><b>To file below FL310 you must remove 'V17' and go direct ELIZA-LRD</b>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMFE KH69C CRP PSX TNV STUFT BEREE3 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\">CHECK PROFILE! Fkeys will cap at 7000 feet if Kingsville SUA is active<\/b>";
					// result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"MFE CRP SAT GUTZZ SOCKK4 DFW\" readonly>";
					result += "<br/><br/>East via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMFE KH69C CRP PSX J29 IAH CRIED BEREE3 KDFW\" readonly><\/b>";
					result += "<br/>West via SJT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMFE ELIZA V17 LRD PIPPI RSG SJT GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/>SE Arrival: <input style=\"width:75%\" value=\"KMFE JIMIE CRP TNV LOA STUFT BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMFE CRP TNV LOA YEAGR4 KDFW\" readonly>";
					break;
			}
		break; // End of MFE

// MGM skipped
// TODO MHT

		case "MIA":
			result = mia_departures(arvl, tail, ac_type, result);
		break; // End of MIA

		case "MKE":
			switch(arvl) {
				case "CLT": // MKE-CLT // Updated 11-14-2025
					result += "<!-- Updated 11-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMKE UECKR6 DELHI EMMLY VHP FLM TAFTT PARQR7 KCLT\" readonly>"; // CDR 1S
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMKE UECKR6 SAMPL ADIME OTENS ANEWA APE HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 0E
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE UECKR6 DELHI WORDY ERECO IIU SKYWA FILPZ7 KCLT\" readonly>"; // CDR 0S
					result += "<br/><br/>SW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE UECKR6 DELHI PXV HITMN THRSR BESTT JONZE8 KCLT\" readonly>"; // CDR 3S
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMKE PMM FWA J149 ROD LYH MAJIC1 KCLT\" readonly>";
					result += "<br/><input style=\"width:75%\"; value=\"KMKE SQUIB VIO CRL FLM J43 VXV LIINN1 KCLT\"; readonly>"; // CDR 3E
					break;
				case "DFW": // MKE-DFW // Updated 12-04-2026
					result += "<!-- Updated 12-04-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMKE ACCRA5 ACCRA RBS J19 STL FSM RRNET SEEVR4 KDFW\" readonly>"; // Based on CDR 0S
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE ACCRA5 ACCRA RBS J71 ENL FAM J137 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR 2S
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE GREAS JAYEX DBQ ROEZZ BUM J87 TUL KLAWW VKTRY2 KDFW\" readonly>"; // CDR 0W
					result += "<br/><br/>East via PXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE UECKR6 DELHI PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR 5S
					result += "<br/>West via ICT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE GREAS JAYEX DBQ ROEZZ MCI ICT HOFFF VKTRY2 KDFW\" readonly>"; // CDR 2W
					result += "<br/><br/>DFW FSM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE GREAS JAYEX DBQ ROEZZ BUM J87 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE GREAS JAYEX DBQ ROEZZ MCI TUL HITUG SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMKE JVL DBQ IRK J87 TUL FINGR9 KDFW\" readonly>";
					break;
				case "ORD": // MKE-ORD // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Max FL180):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMKE ZANDI MADII7 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMKE LYNNI ERNNY8 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMKE OBK KORD\" readonly>"; // CDR 0S
					break;
				case "PHX": // MKE-PHX // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-29-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMKE GREAS JAYEX ALO LNK J146 GLD ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE GREAS JAYEX MCW J148 ONL YANKI FQF J10 RSK GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE ACCRA5 ACCRA RBS J19 STL Q176 TOTOE FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South via IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE ACCRA5 ACCRA RBS J19 STL J8 SGF J78 IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMKE ACCRA5 ACCRA RBS ENL HAKAT Q28 GRAZN FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMKE DBQ IOW PWE HLC J64 PUB ALS J102 GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of MKE

		// TODO MLB

// MLI skipped
// MOB skipped

		case "MRY":
			switch(arvl) {
				case "DFW": // MRY-DFW // Updated 10-29-2026
					result += "<!-- Updated 10-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMRY SNS PXN NTELL CABAB KENNO BTY J92 BLD J72 TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMRY SNS PXN NTELL Q158 MYCAL LAS J76 FTI J58 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMRY AVE J6 PMD J65 KOFFA J169 TFD J50 SSO J4 EWM BGS GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>NE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMRY SNS FRA OAL J58 MLF J28 ICT TUL HITUG SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMRY SNS FRA OAL MLF DVC CIM PNH UKW8 KDFW\" readonly>";
					break;
				case "LAX": // MRY-LAX // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMRY BSR TOKIO HUULL2 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMRY MQO SXC LEENA8 KLAX\" readonly>";
					break;
				case "PHX": // MRY-PHX // Updated 07-15-2026
					result += "<!-- Updated 07-15-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMRY AVE BOILE BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMRY SNS PXN NTELL Q174 SKANN Q13 WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMRY AVE BOILE BLH HYDRR1 KPHX\" readonly>"; 
					break;
			}
		break; // End of MRY

		case "MSN":
			switch(arvl) {
				case "CLT": // MSN-CLT // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 12-21-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMSN WAITS OBK FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN WAITS PMM FWA ROD HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN WAITS OBK CADIZ J89 BVT IIU SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North via CLE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN BAE J34 DJB J85 NEALS LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>SW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSN UIN FAM J151 VUZ THRSR BESTT JONZE8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMSN WAITS OBK VHP FLM HMV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // MSN-DFW // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 12-21-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMSN DBQ LOAMY SGF RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN BDF STL FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN DBQ ROEZZ BUM J87 TUL KLAWW VKTRY2 KDFW\" readonly>"; // CDR 0
					result += "<br/><br/>NW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN DBQ ROEZZ MCI ICT HOFFF VKTRY2 KDFW\" readonly>"; // CDR 2W
					result += "<br/>SE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN BDF ENL J71 MEM J35 SQS MLU YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>DFW FSM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN DBQ ROEZZ BUM J87 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN DBQ ROEZZ MCI TUL HITUG SEEVR4 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMSN DBQ IRK IRW SPS UKW UKW8 KDFW\" readonly>";
					break;
				case "ORD": // MSN-ORD // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL170):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KMSN JVL JVL1 KORD\" readonly>";
					//result += "<br/><br/><b>Non RNAV</b>";
					break;
					break;
				case "PHL": // MSN-PHL // Updated 12-21-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSN BAE J34 VIO CRL CXR EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN WAITS OBK TTH IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "PHX": // MSN-PHX // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 12-21-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMSN DBQ LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN MCW OBH MCK PUB ALS GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN DBQ CHASY J18 GCK CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via DEN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN MCW J148 ONL J114 YANKI FQF RSK GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South via IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN UIN SGF J78 IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSN UIN SGF RZC ADM ABI J66 EWM PINNG1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMSN MCW ONL PUB ALS J102 GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of MSN

		case "MSO":
			switch(arvl) {
				case "DFW": // MSO-DFW // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-01-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMSO MZULA5 LKT J52 OCS J206 DBL GOSIP Q154 KENTO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSO MZULA5 LKT DBS JUGIV Q148 BVO HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSO MZULA5 LKT PIH MTU DVC RSK J15 CNX BGS GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of MSO

		case "MSP":
			switch(arvl) {
				case "CLT": // MSP-CLT // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMSP ZMBRO7 ODI J30 JOT VHP FLM TAFTT PARQR7 KCLT\" readonly>"; // CDR E3
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP WLSTN7 GRB PMM FWA FLM TAFTT PARQR7 KCLT\" readonly>"; // CDR E1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP RST1 ALO STL Q19 HITMN TAZZA FILPZ7 KCLT\" readonly>"; // CDR S2
					result += "<br/><br/>North via DJB<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP WLSTN7 GRB VIO J34 DJB J85 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // Based on CDR N2
					result += "<br/>SW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ J21 OVR J41 VUZ THRSR BESTT JONZE8 KCLT\" readonly>"; // Based on CDR S3
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSP ALO J233 STL J45 BNA J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // MSP-DFW // Updated 09-23-2025
					result += "<!-- Updated 09-23-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ OVR J21 IRW IBAKE VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP WLSTN7 GRB BAE EDENS RZC FSM RRNET SEEVR4 KDFW\" readonly>"; // CDR E1
					result += "<br/>West/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP LEINY6 LEINY RAP J17 TBE PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Playbook:</b>";
					result += "<br/>BEREE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ OVR J21 ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW EAST 1+2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ OVR PWE ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW FSM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ OVR J41 MCI J25 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ OVR J21 ICT TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ OVR J21 IRW FINGR9 KDFW\" readonly>";
					break;
				case "MIA": // MSP-MIA // Updated 11-10-2026
					result += "<!-- Updated 11-10-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSP TOTTZ1 ALO J233 SKBOZ Q19 HITMN ACORI FROGZ5 KMIA\" readonly>"; // CDR P1
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP HTDSH1 BRIBE ENL PLESS Q19 HITMN ACORI FROGZ5 KMIA\" readonly>"; // CDR H3
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP SNOWZ1 DABOY MCI J41 MEM JILLS MGM ACORI FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // MSP-ORD // Updated 01-22-2026
					result += "<!-- Updated 01-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSP RST1 RST ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP WLSTN7 GRB FGHRN MADII7 KORD\" readonly>"; // CDR E1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP ORSKY3 ONTIJ DABOY DSM DRAMS BENKY6 KORD\" readonly>"; // CDR B1
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSP MCW JVL1 KORD\" readonly>";
					break;
				case "PHX": // MSP-PHX // Updated 10-29-2026
					result += "<!-- Updated 10-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSP SNOWZ1 LLUKY LBF HGO PUB ALS J102 GUP EAGUL6 KPHX\" readonly>"; // Based on CDR P1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP BITEZ1 LEINY VIVID PUB ALS GUP EAGUL6 KPHX\" readonly>"; // CDR W2
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP SNOWZ1 ZZEEE OVR SLN J18 FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via HBU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP BITEZ1 LEINY VIVID Q88 CHUWY BJC HBU J10 RSK GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South/ZDV Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP TOTTZ1 ALO J233 IRK J87 BUM Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via RAP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP BITEZ1 LEINY RAP J158 DDY J107 URNUW J11 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSP TOTTZ1 ALO J233 IRK J87 TUL ADM ABI J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/><br/>EAGUL 2: <input style=\"width:75%\" value=\"KMSP SCHEP1 RXANN TEYOU LLUKY PUB J64 RSK FLG DUTEY MAIER BRUSR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMSP ONL LBF PUB ALS J102 GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of MSP

		case "MSY":
			switch(arvl) {
				case "CLT": // MSY-CLT // Updated 12-13-2026
					result += "<!-- Updated 12-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSY CATLN BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MERDN JAMMR BESTT JONZE8 KCLT\" readonly>"; // CDR 1P
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI J2 CEW ALLMA PONZE BANKR8 KCLT\" readonly>"; // CDR 0J
					result += "<br/><br/>NW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB MHZ GOOGY TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO JONZE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:65%\" value=\"KMSY SJI J2 CEW ALLMA PONZE BANKR8 KCLT\" readonly>";
					result += "<br/>CLT NO JONZE BANKR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:65%\" value=\"KMSY SJI J2 CEW ALLMA ISUZO CHECR STOCR7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMSY HRV SJI MGM RMG SOT LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // MSY-DCA // Updated 10-05-2025
					result += "<!-- Updated 10-05-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSY CATLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB MHZ VUZ ODF KTOWN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI CEW ALLMA TEEEM Q109 PANDY SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>"; // CDR 0C
					result += "<br/><br/>North via ROD<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY MCB MEMFS PXV RINTE APE J30 LUISE FRDMM7 KDCA\" readonly>"; // CDR 2T
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/><br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI CEW ALLMA TEEEM Q109 PANDY SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB MEMFS STL J101 SPI JOT ZIINE Q186 WOOST J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY CATLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>MGM 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY CATLN FRDDO NOKIE TWINS BLAAN Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>VLKNN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY CATLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					break;
				case "DFW": // MSY-DFW // Updated 10-12-2025
					result += "<!-- Updated 10-12-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input class=\"cdr_input\" style=\"width:75%\" value=\"KMSY AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB MHZ JRHED SEEVR4 KDFW\" readonly>"; // CDR 9S
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY IAH CRIED BEREE3 KDFW\" readonly>"; // CDR 6S
					result += "<br/><br/>DFW EAST 1/2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>"; // CDR 7S
					result += "<br/><b>MSY IAH... is also okay to file<\/b>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSY MCB EMG YEAGR4 KDFW\" readonly>";
					break;
				case "LGA": // MSY-LGA // Updated 10-05-2025
					result += "<!-- Updated 10-05-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSY CATLN Q22 BURGG Q60 HURTS PROUD2 KLGA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB WINAP Q40 MISLE RMG BURGG Q60 HURTS PROUD2 KLGA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI CEW ALLMA TEEEM Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR 0C
					result += "<br/><br/>North via ROD<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KMSY MCB MEMFS PXV RINTE KLYNE Q29 WWSHR TEESY J146 ETG MIP4 KLGA\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/><br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI CEW ALLMA TEEEM Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>";
					result += "<br/>HITMN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY MCB J35 XESSS MEMFS Q34 GVE PROUD2 KLGA\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB MEMFS STL J101 SPI JOT J146 ETG MIP4 KLGA\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY CATLN Q22 BURGG Q60 HURTS PROUD2 KLGA\" readonly>";
					result += "<br/>MGM 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY CATLN FRDDO NOKIE TWINS BLAAN Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>";
					break;
				case "MIA": // MSY-MIA // Updated 10-24-2025
					result += "<!-- Updated 10-24-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/>OW: <input style=\"width:75%\" value=\"KMSY BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>"; // CDR 0Q
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY CEW J2 DEFUN FROGZ5 KMIA\" readonly>"; // CDR 0L
					break;
				case "ORD": // MSY-ORD // Updated 12-21-2025
					result += "<!-- Updated 12-21-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSY MCB SQS FTZ SHAIN2 KORD\" readonly>";
					result += "<br/><br/>East/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI MGM GQO GLAZR Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY AEX EIC TUL J87 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>ORD JVL 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY MCB IZAAC XESSS MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB SQS XESSS MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO BENKY CHPMN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB IZAAC XESSS MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD OXI ROYKO 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY MCB MEMFS SGF MCI J26 IRK BENKY6 KORD\" readonly>";
					break;
				case "PHL": // MSY-PHL // Updated 10-05-2025
					result += "<!-- Updated 10-05-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSY CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB WINAP Q40 MAULS GVE PAATS4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR 0C
					result += "<br/><br/>North via JST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY MCB MEMFS PXV RINTE JST BOJID4 KPHL\" readonly>"; // CDR 2T
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/><br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY SJI CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>HITMN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY MCB J35 XESSS MEMFS Q34 MAULS BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB MEMFS STL J101 SPI JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>MGM 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY CATLN FRDDO NOKIE TWINS BLAAN Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>VLKNN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMSY GCV MGM LGC ODF SPA GSO BEARI FAK SWL VCN9 KPHL\" readonly>";
					break;
				case "PHX": // MSY-PHX // Updated 06-19-2026
					result += "<!-- Updated 06-19-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 11-07-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KMSY LFT LCH J2 IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY AEX J58 FUZ TXO J72 ABQ J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY TBD PEKON VUH PSX SLENA KOBLE MRTHN Q166 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North/ZFW Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMSY MCB J35 SQS LIT TUL MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>MEX OBGIY WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY TBD KCEEE SLENA OBGIY AGNID CUS DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>MEX OBGIY WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMSY TBD KCEEE SLENA OBGIY AGNID VYLLA TUS HOTTT PINNG1 KPHX\" readonly>";
					break;
			}
		break; // End of MSY

		case "MTJ":
			switch(arvl) {
				case "DFW": // MTJ-DFW // Updated 12-19-2025
					result += "<!-- Updated 12-19-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMTJ HBU3 HBU J206 ALS PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMTJ HBU3 HBU KANON GOSIP Q154 NOSEW MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMTJ HBU3 HBU ALS TCC GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North via GCK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMTJ HBU3 HBU LAA GCK MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South via ABQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMTJ MTJ2 MTJ RSK J15 ABQ J72 TXO TURKI VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KMTJ MTJ2 MTJ HBU J206 ALS PNH UKW8 KDFW\" readonly>";
					break;
			}
		break; // End of MTJ

		case "MYR":
			switch(arvl) {
				case "CLT": // MYR-CLT // Updated 09-23-2025
					result += "<!-- Updated 09-23-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL160):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMYR OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMYR FLO RASLN1 KCLT\" readonly>";
					// result += "<br/><br/><b>CDRS</b>";
					break;
				case "DCA": // MYR-DCA // Updated 12-21-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMYR AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMYR FLO SPA J85 NEALS SITTR TRUPS6 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "DFW": // MYR-DFW // Updated 09-23-2025
					result += "<!-- Updated 09-23-2025 P -->"
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-23-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KMYR CHS DBN MGM J20 MHZ YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMYR GRD GQO MEM J66 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMYR CHS SAV AMG CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KMYR CHS DBN MGM MEI MHZ CQY3 KDFW\" readonly>";
					break;
				case "PHL": // MYR-PHL // Updated 12-21-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KMYR ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KMYR WENDI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KMYR FLO BZM KONGO Q71 EMNEM JST BOJID4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of MYR

		case "OKC":
			switch(arvl) {
				case "CLT": // OKC-CLT // Updated 08-04-2025
					result += "<!-- Updated 08-04-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOKC FUNNL3 PHARA ARG BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><b>Can use .. PHARA MEM TAZZA .. to get a little farther south<\/b>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOKC RDHWK3 HOLLE LIT J14 YAALL VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOKC TRUPR3 DRLER SGF J98 FAM J78 IIU TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOKC TUL RZC ARG J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // OKC-DCA // Updated 08-04-2025
					result += "<!-- Updated 08-04-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KOKC TRUPR3 DRLER FAM J78 HVQ TRUPS6 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOKC TRUPR3 DRLER SGF J8 STL J24 VHP ROD APE J30 LUISE FRDMM7 KDCA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOKC TEBRD3 ATOKA TXK J52 SQS HRISN Q30 VLKNN THRSR KBLER Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					break;
				case "DFW": // OKC-DFW // Updated 09-30-2025
					result += "<!-- Updated 09-30-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route: (Expect FL230)</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOKC MUDDE3 MUDDE RBUKL VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOKC RDHWK3 HOLLE MLC AXXEE SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KOKC OLGUY3 YOUSE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOKC IRW FINGR9 KDFW\" readonly>";
					break;
			}
		break; // End of OKC

		case "OMA":
			switch(arvl) {
				case "CLT": // OMA-CLT // Updated 06-21-2026
					result += "<!-- Updated 06-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOMA LMN IRK J151 STL PXV KI45O SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><b>KI45O included to stay out of ZME</b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA DSM J10 IOW MZV BDF RBS VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA MCI FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>South via ATL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA MCI J41 VUZ THRSR BESTT JONZE8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KOMA LMN J151 STL J45 BNA J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // OMA-DFW // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-30-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KOMA OVR J21 ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA MCI BUM RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA LNK HLC GCK EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>West via BGS<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA LNK HLC GCK PNH BGS GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOMA MCI TUL FINGR9 KDFW\" readonly>";
					break;
				case "MIA": // OMA-MIA // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-01-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KOMA MCI J41 MEM LDK ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA DSM J10 IOW RBS IIU Q79 THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA MCI J41 SGF LIT SQS MERDN DEFUN FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East via SPA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA DSM MZV BVT HEVAN Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA LNK SLN OKM TXK AEX J58 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // OMA-ORD // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOMA FOD MYRRS FYTTE7 KORD\" readonly>";
					// todo north
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA STJ IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOMA FOD MCW JVL1 KORD\" readonly>";
					break;
				case "PHX": // OMA-PHX // Updated 02-05-2026
					result += "<!-- Updated 02-05-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-05-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KOMA LNK J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA OBH AYOLE Q114 ZAKRY Q88 VERKN CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA OVR SLN J18 GCK CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KOMA OVR J21 ICT SPS BGS J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					// result += "<br/>South: <input style=\"width:75%\" value=\"KOMA OVR J21 ICT J26 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KOMA PWE HLC J64 PUB ALS J102 GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of OMA

		case "ONT":
			switch(arvl) {
				case "CLT": // ONT-CLT // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KONT RAJEE4 AVRRY PKE J134 DRK J6 IRW FSM ARG J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KONT SNSHN5 LAS J146 DVC PUB J28 ICT SGF BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH J169 TFD J50 SSO J4 FUZ ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North via MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KONT SNSHN5 LAS J146 DVC J197 HGO HLC J80 MCI J24 STL PXV KI45O SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South via IAH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH J65 KOFFA J169 TFD J50 ELP J2 JCT J86 IAH LCH J138 SJI CEW ALLMA ISUZO CHECR STOCR7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO FILPZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH J169 TFD J50 SSO EWM J66 ABI J4 FUZ UIM ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/>CLT NO JONZE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 AVRRY LANCY DRK J6 IRW FSM MEMFS Q34 HITMN TAZZA FILPZ7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>"
					// result += "<br/><input style=\"width:75%\"; value=\"KONT NIKKL1 TRM PKE J78 IRW J98 TUL J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // ONT-DFW // Updated 12-12-2026
					result += "<!-- Updated 12-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>"; // CDR JE
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 AVRRY LANCY J96 DRK J78 ABQ J72 TXO TURKI VKTRY2 KDFW\" readonly>"; // Based on CDR UK
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH TFD J50 ELP J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>"; // CDR TN
					result += "<br/><br/>North via RSK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KONT SNSHN5 J76 LAS TBC J64 RSK CIM PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b>For ZAB Avoid: ...RSK J110 GCK END IBAKE VKTRY2 KDFW<\/b>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BGTOE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT MTBAL CNERY BLH J169 TFD J50 ELP FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW BOOVE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT AVRRY LANCY ABQ J72 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW VKTRY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT MTBAL CNERY BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT MTBAL CNERY BLH TFD J50 ELP J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					result += "<br/>MOJAVE EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT MTBAL CNERY BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT JLI IPL J2 GBN J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KONT POM1 DAG EED J6 DRK SJN J74 TXO UKW8 KDFW\" readonly>";
					break;
				case "PHX": // ONT-PHX // Updated 03-14-2026
					result += "<!-- Updated 03-14-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL270):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH HYDRR1 KPHX\" readonly>"; // CDR ME
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT SNSHN5 LAS PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT JLI IPL J2 HOGGZ HYDRR1 KPHX\" readonly>"; // CDR SE
					result += "<br/><br/>MOJAVE EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>PHX NO J92<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT RAJEE4 MTBAL CNERY BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KONT JLI IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KONT NIKKL1 TRM J169 BLH ARLIN4 KPHX\" readonly>";
					break;
			}
		break; // End of ONT

		case "ORD":
			result = ord_departures(arvl, tail, ac_type, result);
		break;

		case "ORF":
			switch(arvl) {
				case "CLT": // ORF-CLT // Updated 10-27-2026
					result += "<!-- Updated 10-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL220):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KORF NUTIY1 NUTIY COUPN CHSLY9 KCLT\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 KELLE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF SWOPE1 ELLDE OKNEE MLLET6 KCLT\" readonly>"; // CDR 41
					result += "<br/><br/>North via BKW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 KELLE MOL BKW LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO CHSLY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF SWOPE1 ELLDE OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/>CLT NO FILPZ PARQR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF SWOPE1 ELLDE OKNEE MLLET6 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KORF TYI RDU LIB MAJIC1 KCLT\" readonly>";
					break;
				case "DFW": // ORF-DFW // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR 00
					// result += "<br/><b style=\"color:orange\">Anything other than FAA Pref (above) will flag Mando Route violation but pref is only for ZDC<\/b>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 KELLE PSK ALEAN Q66 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 51
					result += "<br/><br/>SW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF SWOPE1 ELLDE YURCK Q109 TEEEM ALLMA CEW J2 LSU LFK J50 CRIED BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KORF TYI SPA ODF VUZ SQS YEAGR4 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BEREE N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD BURGG MEMFS LIT FEWWW BRDJE5 KDFW\" readonly>";
					result += "<br/>DFW BEREE S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD BURGG MEMFS LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>DFW EAST 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD DEBIE IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 1 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD DEBIE IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD DEBIE IPTAY CHOPZ THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD DEBIE IPTAY CHOPZ THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW SEEVR 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 RDU SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN WHINY4 KDFW\" readonly>";
					break;
				case "MIA": // ORF-MIA // Updated 02-05-2026
					result += "<!-- Updated 02-05-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KORF SWOPE1 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KORF SWOPE1 ELLDE Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF COUPN BEETN RDU SHPRD AWYAT Q52 CHOPZ HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>MIA VIA MOGAE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF SWOPE1 ELLDE Q97 EBAYY MOGAE BNFSH3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KORF NUTIY1 DEEEZ Q409 ISUZO BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					break;
			}
		break; // End of ORF

// PBI - SEE KDJT

		case "PDX":
			switch(arvl) {
				case "DFW": // PDX-DFW // Updated 02-05-2026
					result += "<!-- Updated 02-05-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-05-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J15 BOI BYI Q154 KENTO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					// result += "<br/><input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J15 JNC ALS PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX LAVAA7 PDT LKT LAMON Q150 EXHAS MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX CASCD4 DSD LKV J5 FMG J92 BLD J72 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX CASCD4 DSD LKV J5 LANDO J65 BLH Q2 EWM J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPDX BTG J16 PDT DNJ J12 TWF J15 JNC ALS PNH UKW8 KDFW\" readonly>";
					break;
				case "MIA": // PDX-MIA // Updated 02-05-2026
					result += "<!-- Updated 02-05-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-05-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J15 BOI J54 LAR GLD J182 RZC ECIGE Q128 JILLS ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX LAVAA7 PDT J16 BIL J151 STL J45 BNA J73 LGC HONID FROGZ5 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J15 BOI BYI Q154 HEATR SPS J58 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>South via ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX CASCD4 DSD LKV J5 LANDO J65 BLH Q4 ELP J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Full OW via SAT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J523 ELY WINEN Q35 CORKR BAVPE J86 FST J138 SAT MUSYL KELPP ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/>Full OW via CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J523 ELY WINEN Q35 CORKR BAVPE J86 FST KH87A CRP PEGLG ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					break;
				case "LAX": // PDX-LAX // Updated 02-05-2026
					result += "<!-- Updated 02-05-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPDX CASCD4 JUDAH JUNEJ Q7 JAGWA BURGL IRNMN2 KLAX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J523 ELY WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX MINNE5 HISKU Q5 STIKM OAK BURGL IRNMN2 KLAX\" readonly>";
					break;
				case "ORD": // PDX-ORD // Updated 02-20-2026
					result += "<!-- Updated 02-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPDX LAVAA7 PDT J16 FSD ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX LAVAA7 SUNED FINUT Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX LAVAA7 PDT J20 FQF J80 MCI J26 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>North via MSP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX LAVAA7 SUNED FINUT DIPHU Q146 SMERF GEP J70 BAE LYNNI ERNNY8 KORD\" readonly>";
					break;
				case "PHL": // PDX-PHL // Updated 06-21-2026
					result += "<!-- Updated 06-21-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-21-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPDX LAVAA7 PDT J16 DPR J34 DJB J60 PSB BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX LAVAA7 SUNED FINUT DIPHU Q146 HUFFR DLL J34 DJB J60 PSB BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J15 BOI J54 LAR LBF LNK IRK SPI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North via GRB<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX LAVAA7 SUNED FINUT DIPHU Q146 TIMMR Q812 ZOHAN HOCKE Q935 WOZEE Q818 CFB SPUDS7 KPHL\" readonly>";
					result += "<br/>South via LIT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX CASCD4 DSD LKV J5 FMG J92 BLD J72 ABQ J6 PNH J14 LIT MEMFS Q34 GVE PAATS4 KPHL\" readonly>";
					break;
				case "PHX": // PDX-PHX // Updated 10-11-2026
					result += "<!-- Updated 10-11-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-06-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPDX WHAMY5 KOATA Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX WHAMY5 IMB J15 RSK GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX CASCD4 PUHTS Q11 PAWLI Q13 WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>West via PMD<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX MINNE5 HISKU Q5 STIKM OAK J1 AVE J6 PMD J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>PHX BUNTR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX HRMNS6 HYJOE LMT J189 LIN CZQ EHF J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPDX HRMNS6 HYJOE LMT J189 LIN CZQ EHF J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPDX HRMNS J189 LMT J92 BLD COYOT5 KPHX\" readonly>";
					break;
			}
		break; // End of PDX

		case "PHL":
			switch(arvl) {
				case "ATL": // PHL-ATL // Updated 01-23-2026
					result += "<!-- Updated 01-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK OZZZI2 KATL\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 MRPIT CEELY Q172 YUTEE SKWKR JJEDI4 KATL\" readonly>"; // CDR KA
					result += "<br/>West via HVQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ HLRRY ONDRE1 KATL\" readonly>"; // CDR J6
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL KATL\" readonly>";
					break;
				case "AUS": // PHL-AUS // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 AEX LUKKN WLEEE7 KAUS\" readonly>"; // Based on CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 LITTR BROBB WINDU KAUS\" readonly>";
					result += "<br/><b>As of 2026-11-27, opt rte bounces between Q80 and Q68 // not sure why if HVQ and LITTR are both on Q68<\/b>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 SESUE SAV AMG DEFUN J2 LCH Q24 MOLLR DBOYS WLEEE7 KAUS\" readonly>";
					result += "<br/><br/>North via STL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 STL FSM BROBB WINDU SEWZY6 KAUS\" readonly>";
					result += "<br/><b>Based on ORD/DTW/MSP to AUS pref routes<\/b>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI J2 LCH DBOYS WLEEE7 KAUS\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY FLIRT MRB PERKS HVQ BNA MEM TXK WINDU BLEWE5 KAUS\" readonly>";
					break;
				case "BDL": // PHL-BDL // Updated 12-13-2026
					result += "<!-- Updated 12-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL200):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH Q450 DPK DPK3 KBDL\" readonly>"; // CDR PH
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL DITCH T416 DRIFT T320 RICED BELTT MAD BRISS KBDL\" readonly>"; // CDR PL
					// result += "<br/><br/>East: <input style=\"width:75%\" value=\"KPHL DITCH T416 DRIFT T320 RICED KEYED MAD BRISS KBDL\" readonly>";
					// result += "<br/>West: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV FQM HNK RKA STELA1 KBDL\" readonly>";
					result += "<br/><br/>PHLYER NORTH (Max FL090)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL FJC T221 LAAYK T216 JUDDS KBDL\" readonly>"; // CDR FF
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW RAV SEG FQM CFB RKA STELA1 KBDL\" readonly>";
					break;
				case "BGR": // PHL-BGR // Updated 09-29-2025
					result += "<!-- Updated 09-29-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-29-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPHL DITCH T416 JIMEE WAVEY SHLEP HTO ENE FRIAR KBGR\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH LLUND BIZEX CAM KBGR\" readonly>"; // CDR CA
					result += "<br/><br/>West via SYR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW CHLSE T449 CFB GTOWN ALB KBGR\" readonly>"; // CDR RA
					break;
				case "BNA": // PHL-BNA // Updated 02-25-2026
					result += "<!-- Updated 02-25-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 YOCKY CUTRR PASLY5 KBNA\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 MAINE ROD MOSEY LOONE RYYMN4 KBNA\" readonly>"; // CDR 64
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 MRPIT CEELY Q172 YUTEE AHN JAGIR SWFFT3 KBNA\" readonly>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR SWFFT3 KBNA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN VXV SWFFT2 KBNA\"; readonly>"; // CDR 48
					break;
				case "BOS": // PHL-BOS // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH Q450 JFK ROBUC3 KBOS\" readonly>"; // CDR PH
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW CHLSE T449 CFB GTOWN PONCT JFUND2 KBOS\" readonly>"; // CDR RA
					// result += "<br/><br/>East: <input style=\"width:75%\" value=\"KPHL DITCH T416 DRIFT T320 YANTC T224 WOONS KBOS\" readonly>";
					// result += "<br/>West: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV FQM DANZI ALB T608 REVER KBOS\" readonly>";
					result += "<br/><br/>TEC: <input style=\"width:75%\" value=\"KPHL RBV V123 PROUD BDR MAD GON PVD KBOS\" readonly>";
					result += "<br/><br/>PHLYER NORTH (Max FL090)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW FJC T221 LAAYK T295 CTR WHATE JFUND2 KBOS\" readonly>";
					break;
				case "BTV": // PHL-BTV // Updated 10-18-2026
					result += "<!-- Updated 10-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL290):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH LLUND BIZEX CAM GRNMT KBTV\" readonly>"; // CDR PH
					result += "<br/><br/>West/PTW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW CHLSE DIANO T212 LAAYK T291 DANZI LAGGS KBTV\" readonly>"; // CDR PT
					result += "<br/><br/>West via SYR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW CHLSE T449 CFB GTOWN LAGGS KBTV\" readonly>"; // CDR RA
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW CHLSE DIANO T212 LAAYK T291 DANZI ALB KBTV\"; readonly>"; // CDR PT
					break;
				case "BUF": // PHL-BUF // Updated 03-12-2026
					result += "<!-- Updated 03-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW CHLSE DIANO V164 FQM STUBN BENEE KBUF\" readonly>"; // CDR PL
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH Q450 JFK CFB KBUF\" readonly>"; // CDR 95
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DQO BELAY MORTY FOXHL RAMAY Q72 HACKS OXMAN KBUF\" readonly>"; // CDR DQ
					result += "<br/><br/>PHLYER WEST (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW T447 DLMAR ELZ BENEE KBUF\" readonly>"; // CDR FP
					break;
				case "CHS": // PHL-CHS // Updated 02-18-2026
					result += "<!-- Updated 02-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR DFENC Q109 JOHAR AMYLU AMYLU3 KCHS\" readonly>"; // CDR PH
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 GSO OBNEE OSPRI7 KCHS\" readonly>"; // CDR 75
					result += "<br/><br/>West via HVQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ J85 SPA DEFFN OSPRI7 KCHS\" readonly>";
					result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 LEJOY HVQ J85 SPA DEFFN OSPRI7 KCHS\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KPHL OOD GROUT SBY ORF ISO ILM KCHS\" readonly>";
					break;
				case "CLE": // PHL-CLE // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL320):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB UPPRR TRYBE4 KCLE\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH LAAYK Q436 HERBA THOME TRYBE4 KCLE\" readonly>"; // CDR 36
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR ROLLN ROLLN2 KCLE\" readonly>"; // CDR 80
					result += "<br/><br/>PHLYER WEST (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW V12 BOYER T356 RAV T438 RASHE TYROO CIP UPPRR TRYBE4 KCLE\" readonly>";
					result += "<br/>PHLYER WEST Alt (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE T456 VINSE JST UPPRR TRYBE4 KCLE\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PSB YTOWN KCLE\" readonly>";
					// result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV J64 EWC ROLLN ROLLN2 KCLE\"; readonly>"; // CDR 64
					break;
				case "CLT": // PHL-CLT // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD CRPLR Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 80
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO SIE B24 LYNUS SILLY HOBOH Y488 STERN Y493 TUBBS DIZNY Y436 PITRW STOCR7 KCLT\" readonly>";
					result += "<br/><br/>PHLYER SOUTH 1+2 (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD T303 OUTLA COUPN CHSLY9 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "CMH": // PHL-CMH // Updated 09-06-2025
					result += "<!-- Updated 09-06-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR CLPRR4 KCMH\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 CANCR WWSHR CBUSS2 KCMH\" readonly>"; // CDR 60
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 EYTEE J149 HACKS SCRLT3 KCMH\" readonly>"; // CDR J6
					result += "<br/><br/>North via JHW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH LAAYK Q436 HERBA JHW WWSHR CBUSS2 KCMH\" readonly>"; // CDR 36
					result += "<br/><br/>PHLYER WEST (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW V12 AGC AIR CLPRR4 KCMH\" readonly>";
					result += "<br/>PHLYER WEST Alt (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE T456 VINSE LEJOY AIR CLPRR4 KCMH\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 MAINE APE KCMH\" readonly>"; // CDR 64
					break;
				case "CVG": // PHL-CVG // Updated 01-23-2026
					result += "<!-- Updated 01-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 COLNS GAVNN8 KCVG\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB SAVVI TIGRR4 KCVG\" readonly>"; // CDR PS
					result += "<br/><br/>PHLYER WEST (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE T456 VINSE LEJOY AIR SAVVI TIGRR4 KCVG\" readonly>"; // CDR FM
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR KCVG\" readonly>";
					break;
				case "DCA": // PHL-DCA // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL120):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL DQO BAINS SUDOY CLIPR CLIPR3 KDCA\" readonly>";
					result += "<br/><b style=\"color:black\">Avg FL100 but charted minimum FL120 at CLIPR for DCA CLIPR arrival<\/b>";
					result += "<br/><br/>TEC (Max FL080)<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL DQO V166 BELAY V378 CLIPR CLIPR3 KDCA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL DQO V166 BELAY V378 BAL KDCA\" readonly>";
					break;
				case "DEN": // PHL-DEN // Updated 06-11-2026
					result += "<!-- Updated 06-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT J146 IOW J10 DSM OBH BRWRY LAWGR4 KDEN\" readonly>"; // Based on CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 BAE J16 MCW J148 ONL PORDR AALLE4 KDEN\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 MCI J24 OATHE CLASH5 KDEN\" readonly>"; // CDR MC
					result += "<br/><br/>South via BNA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN Q66 METWO BNA J46 TUL GCK KIISS CLASH5 KDEN\" readonly>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR VLKNN MEMFS RZC PER GCK KIISS CLASH5 KDEN\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV J64 FWA JOT J60 LNK OBH BRWRY LAWGR4 KDEN\"; readonly>"; // CDR 64
					break;
				case "DFW": // PHL-DFW // Updated 08-06-2025
					result += "<!-- Updated 08-06-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR PH
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN Q66 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 48
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FYLLS PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR 80
					result += "<br/><br/>South/OOD<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR KA
					result += "<br/>North/DITCH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH LAAYK Q436 HERBA JHW Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR 36
					// result += "<br/>DQO/North via STL: <input style=\"width:75%\"; value=\"KPHL DQO BELAY MORTY OTTTO Q176 STL SGF HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ J78 PXV J131 LIT WILBR9 KDFW\" readonly>";
					break;
				case "DSM": // PHL-DSM // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 IOW J10 DSM KDSM\" readonly>"; // CDR 60
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 VHP J80 SPI IRK DSM KDSM\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 IOW J10 DSM KDSM\"; readonly>"; // CDR 60
					break;
				case "DTW": // PHL-DTW // Updated 09-23-2025
					result += "<!-- Updated 09-23-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT BRNAN Q42 PSYKO KOZAR BONZZ2 KDTW\" readonly>"; // CDR PH
					result += "<br/><br/>North/PTW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 EWC EEEZI BONZZ BONZZ2 KDTW\" readonly>"; // CDR 64
					// TODO South
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL MXE PENSY J110 LEJOY KOZAR BONZZ2 KDTW\"; readonly>"; // CDR 80
					break;
				case "EYW": // PHL-EYW // Updated 10-11-2025
					result += "<!-- Updated 10-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/>OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR EARZZ Q131 WAALT Y289 BAHAA AR17 HIBAC EBAYY FNTSY1 KEYW\" readonly>";
					result += "<br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR PAACK Q97 EBAYY FNTSY1 KEYW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR EARZZ SKARP Y313 HOAGG PERMT ZFP BR69V MAYKO FNTSY1 KEYW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 ENEME FNTSY1 KEYW\" readonly>";
					result += "<br/><br/>West via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ SPAYD VXV THRSR HONID Q81 BULZI KRAKN1 KEYW\" readonly>";
					break;
				case "FLL": // PHL-FLL // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD CRPLR KOOKI Q161 CHIEZ Y291 MAJIK CUUDA3 KFLL\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR PAACK Q97 PRMUS CUUDA3 KFLL\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 ENEME TEEKY4 KFLL\" readonly>"; // CDR TA
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO SIE B24 LYNUS SILLY Y485 STERN Y493 JENKS MAJIK CUUDA3 KFLL\" readonly>"; // CDR AZ
					result += "<br/>West via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ SPAYD VXV THRSR ZPLEN TEEKY4 KFLL\" readonly>"; // CDR 6A
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG QUIWE Q93 PRMUS CUUDA3 KFLL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL OOD SBY ORF ISO ILM CHS OMN MLB KFLL\" readonly>";
					break;
				case "GRR": // PHL-GRR // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB KGRR\" readonly>"; // CDR PH
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 EYTEE J149 FWA VIO KGRR\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 DJB KGRR\"; readonly>"; // CDR PH
					break;
				case "IAH": // PHL-IAH // Updated 11-14-2025
					result += "<!-- Updated 11-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 AEX DOOBI3 KIAH\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 LITTR Q33 SWEUP ZEEKK3 KIAH\" readonly>"; // CDR J6
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 GVE LYH COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV LINKK1 KIAH\" readonly>"; // CDR S5
					result += "<br/><br/>OOD/E Coast<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 SESUE PANDY TWINS NOKIE MGMRY CATLN Q56 SJI LINKK1 KIAH\" readonly>"; // CDR CH
					// result += "<br/><br/>DQO TNL SW: <input style=\"width:75%\"; value=\"KPHL DQO BELAY MORTY LITME HIRCK CLTCH KERRK MAULS Q40 AEX SKNRD5 KIAH\" readonly>";
					// result += "<br/>TXMEX N/S: <input style=\"width:75%\"; value=\"KPHL STOEN Q75 GVE LYH COLZI DEBIE BGRED MGM SJI NNCEE2 KIAH\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL MXE PENSY J110 STL J101 LIT J180 SWEUP ZEEKK3 KIAH\" readonly>";
					break;
				case "IND": // PHL-IND // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT BRNAN Q42 HIDON RINTE SNKPT2 KIND\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB RINTE SNKPT2 KIND\" readonly>"; // CDR 60
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 DJB RINTE SNKPT2 KIND\"; readonly>"; // CDR 60
					result += "<br/><span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KPHL PTW HAR J152 ROD CLANG7 KIND\" readonly>";
					break;
				case "JAX": // PHL-JAX // Updated 03-23-2026
					result += "<!-- Updated 03-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 SESUE ESENT LUNNI2 KJAX\" readonly>"; // CDR PH
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 GSO Q83 WURFL ESENT LUNNI2 KJAX\" readonly>"; // CDR 75
					result += "<br/><br/>West via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q147 BURGG IRQ FINNE OHDEA2 KJAX\" readonly>"; // CDR J6
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD GROUT SBY ORF ISO ILM CHS SAV KJAX\" readonly>";
					break;
				case "LAS": // PHL-LAS // Updated 10-04-2025
					result += "<!-- Updated 10-04-2025 P -->";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 MCI J24 SLN J102 ALS J44 RSK J64 TBC SQIRE RKSTR4 KLAS\" readonly>"; // CDR MC
					result += "<br/><br/>North/PTW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 FWA KG66K DIYAP Q136 ZIRKL FQF J80 JNC HVE GGAPP CHOWW4 KLAS\" readonly>";
					result += "<br/>South/MXE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 VHP J24 STL Q176 CIM J96 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/><br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG FSM IRW PNH J58 FTI J8 GUP HAHAA RKSTR4 KLAS\" readonly>";
					result += "<br/><br/>South via TXK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 BFOLO FIBER HRISN IZAAC SUTTN J52 TXK BYP UKW HNKER TXO J72 GUP HAHAA RKSTR4 KLAS\" readonly>"; // CDR G2
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 BFOLO FIBER HRISN IZAAC TXK J42 ABI J66 EWM DMN GREBE J86 INW HAHAA RKSTR4 KLAS\" readonly>"; // Based on CDR EM
					result += "<br/><br/>MEX OBGIY WEST 2: <input style=\"width:75%\" value=\"KPHL STOEN Q75 GVE LYH COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX THX OBGIY AGNID VYLLA J92 DRK ELLDA RKSTR4 KLAS\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW J48 PENSY J110 AIR J80 MCI J24 HGO J197 DVC PGA BLAID2 KLAS\" readonly>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 HVE GGAPP CHOWW4 KLAS\" readonly>"; // CDR 60
					break;
				case "LAX": // PHL-LAX // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 BUM Q176 CIM J134 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR ST
					result += "<br/><br/>PTW/North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB MAYZE JOT J87 MZV WELKY Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/><b>J60: .. JOT J60 DVV ZAKRY Q88 HAKMN ANJLL4 KLAX<\/b>";
					result += "<br/>STOEN/South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 BFOLO FIBER HRISN IZAAC EIC FUZ J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // Based on CDR EM
					result += "<br/><br/>DITCH/North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH Q437 HNNAH Q450 JFK CFB Q818 WOZEE Q935 HOCKE BAE J16 MCW J148 DTA MLF WINEN Q73 HAKMN ANJLL4 KLAX\" readonly>"; // CDR 95
					result += "<br/>South via HRV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 NIOLA GRGIA ARNNY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // CDR EP
					result += "<br/><br/>DQO TUNNEL WEST (FL230 to OTTTO)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DQO BELAY MORTY FOXHL OTTTO COLNS Q176 CIM DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR DQ
					result += "<br/>MEX OBGIY WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 GVE LYH COLZI Q52 CHOPZ MGMRY SJI LEV BOWFN HOODO PSX THX OBGIY AGNID VYLLA J92 TUS J104 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE LRP J6 FLIRT J110 VHP J80 MCI J24 SLN J96 DRK J231 TNP SEAVU2 KLAX\" readonly>";
					break;
				case "LGA": // PHL-LGA // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL080):</b>";
					result += "<br/>TEC: <input style=\"width:75%\"; value=\"KPHL RBV V123 PROUD KLGA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "MCI": // PHL-MCI // Updated 09-21-2025
					result += "<!-- Updated 09-21-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 SPI EUING RUDDH3 KMCI\" readonly>"; // CDR PH
					result += "<br/><br/>North/PTW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB MAYZE JOT BDF BULET RUDDH3 KMCI\" readonly>";
					result += "<br/>South/ZOB Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 COLNS Q176 STL EUING RUDDH3 KMCI\" readonly>";
					result += "<br/><br/>DITCH/North: <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH Q437 HNNAH LAAYK Q436 HERBA JHW DJB J60 JOT J26 BDF BULET RUDDH3 KMCI\" readonly>"; // CDR 36
					result += "<br/>STOEN/South: <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL STOEN GVE PERRI HVQ OCASE PXV TWRAY J98 SGF NELVY MHOMS3 KMCI\" readonly>";
					break;
				case "MCO": // PHL-MCO // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR Q85 LPERD SNFLD3 KMCO\" readonly>"; // CDR PH
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR EARZZ Q131 WAALT Y289 BAHAA HIBAC ALYNA4 KMCO\" readonly>"; // CDR AR
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 GSO Q83 ROYCO Q85 LPERD SNFLD3 KMCO\" readonly>"; // CDR 75
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO SIE B24 LYNUS SILLY Y485 STERN Y493 BAHAA HIBAC ALYNA4 KMCO\" readonly>"; // CDR AZ
					result += "<br/>West via SPA<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG WHYYT GRNCH5 KMCO\" readonly>"; // CDR 48
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG QUIWE Q93 GIPPL Q85 LPERD SNFLD3 KMCO\" readonly>";
					break;
				case "MEM": // PHL-MEM // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD BLUZZ5 KMEM\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FYLLS PXV BLUZZ5 KMEM\" readonly>"; // CDR 80
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 JAARE GQO TALLO VANZE3 KMEM\" readonly>"; // CDR 48
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 JAARE GQO TALLO VANZE3 KMEM\"; readonly>"; // CDR 48
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR VLKNN WASER VANZE3 KMEM\" readonly>";
					break;
				case "MIA": // PHL-MIA // Updated 12-22-2025
					result += "<!-- Updated 12-22-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR BGBRD Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR PAACK Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR TR
					// result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR SA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK COREX THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 48
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO SIE B24 LYNUS SILLY Y485 STERN Y493 JENKS HOAGG BNFSH3 KMIA\" readonly>"; // CDR AZ
					result += "<br/>West via VXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ SPAYD VXV THRSR HONID FROGZ5 KMIA\" readonly>"; // CDR 6A
					// result += "<br/><br/>ATLANTIC SOUTH 1: <input style=\"width:75%\"; value=\"KPHL OOD TEBEE HAYDO SIE WICKE LYNUS CUMBY LOZER WHOOS WEAKK JENKS HOAGG BNFSH3 KMIA\" readonly>";
					// result += "<br/>CAPE LAUNCH 1: <input style=\"width:75%\"; value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR PAACK Q97 MALET GERCK GREAD CSTAL3 KMIA\" readonly>";
					// result += "<br/>VACAPES SOUTH 1: <input style=\"width:75%\"; value=\"KPHL OOD TEBEE HAYDO SIE B24 CORNE ECG WEAKK JENKS HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL OOD GROUT SBY ORF ISO ILM CHS OMN ANNEY4 KMIA\" readonly>";
					break;
				case "MKE": // PHL-MKE // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CRL PEGEE GETCH LYSTR SUDDS KMKE\" readonly>"; // CDR PH
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR DJB CRL PEGEE GETCH LYSTR SUDDS KMKE\" readonly>"; // CDR 80
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV J64 EWC DJB CRL PEGEE GETCH LYSTR SUDDS KMKE\"; readonly>"; // CDR 64
					break;
				case "MSP": // PHL-MSP // Updated 04-11-2026
					result += "<!-- Updated 04-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 VIO KAMMA KKILR4 KMSP\" readonly>"; // CDR 60
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 VIO KAMMA KKILR3 KMSP\"; readonly>"; // CDR 60
					break;
				case "MSY": // PHL-MSY // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 NIOLA MERDN TRSSH2 KMSY\" readonly>"; // CDR PH
					result += "<br/><br/>North<input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 SOPIE MEM J35 MCB TRSSH2 KMSY\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI MNSTR2 KMSY\" readonly>"; // CDR D1
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI MNSTR2 KMSY\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ VXV NIOLA MERDN TRSSH2 KMSY\"; readonly>"; // CDR J6
					break;
				case "MYR": // PHL-MYR // Updated 11-13-2026
					result += "<!-- Updated 11-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR KTEEE TORST1 KMYR\" readonly>"; // CDR PH
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q147 BURGG SLOJO BRDWK1 KMYR\" readonly>"; // CDR J6
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ J85 SPA CAE KMYR\"; readonly>"; // CDR J6
					break;
				case "OMA": // PHL-OMA // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT J60 IOW DSM LANTK2 KOMA\" readonly>"; // CDR 60
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 SPI IOW DSM LANTK2 KOMA\" readonly>"; // CDR 80
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 IOW DSM LANTK2 KOMA\"; readonly>"; // CDR 60
					break;
				case "ORD": // PHL-ORD // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV Q62 WATSN WATSN4 KORD\" readonly>"; // CDR PH
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 EYTEE J149 FWA WATSN4 KORD\" readonly>"; // CDR X6
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV J64 FWA KORD\" readonly>";
					break;
				case "ORF": // PHL-ORF // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD OUTLA1 KORF\" readonly>"; // CDR PR
					result += "<br/><br/>PHLYER SOUTH (Max FL060)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD ENO T335 TRPOD T303 OUTLA KORF\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL STOEN REEFI EMI J48 MOL TERKS2 KORF\"; readonly>"; // CDR 48
					break;
				case "DJT": // PHL-DJT // Updated 11-07-2026
					result += "<!-- Updated 11-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR EARZZ Q131 WAALT Y289 DULEE CLMNT3 KDJT\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR PAACK Q97 KENLL CPTAN4 KDJT\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 ENEME VUUDU3 KDJT\" readonly>"; // CDR TA
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO SIE B24 LYNUS SILLY Y485 STERN Y493 BAHAA DULEE CLMNT3 KDJT\" readonly>"; // CDR AZ
					result += "<br/>West via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q147 BURGG ENEME VUUDU3 KDJT\" readonly>"; // CDR J6
					result += "<br/><br/>NE TO FL VIA J48 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG QUIWE Q93 KENLL CPTAN4 KDJT\" readonly>";
					result += "<br/>NE TO FL VIA Q75 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL STOEN Q75 ENEME VUUDU3 KDJT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "PDX": // PHL-PDX // Updated 03-24-2026
					result += "<!-- Updated 03-24-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 03-24-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT DBQ MCW J16 PDT JKNOX HHOOD6 KPDX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 DPR J16 PDT JKNOX HHOOD6 KPDX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 FQF J20 PIH J163 BOI J15 IMB JOTBA HHOOD6 KPDX\" readonly>";
					result += "<br/><br/>South via IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG FSM IRW PNH ALS JNC J15 IMB JOTBA HHOOD6 KPDX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 LNK ONL J151 BIL J16 PDT JKNOX HHOOD6 KPDX\"; readonly>"; // CDR 60
					break;
				case "PHX": // PHL-PHX // Updated 10-14-2025
					result += "<!-- Updated 10-14-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 10-14-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 STL Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT BRNAN Q42 LCOLN IRK SLN J96 GUP EAGUL6 KPHX\" readonly>"; // Based on CDR 8N
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG FSM IRW J78 ZUN EAGUL6 KPHX\" readonly>"; // CDR P1
					result += "<br/><br/>North via LNK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT J60 LNK J44 FQF J128 TBC TENTS BRUSR1 KPHX\" readonly>"; // Based on CDR 60
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 LITTR BYP ABI J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>South via VUZ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 BFOLO FIBER HRISN IZAAC EIC J4 ABI J66 EWM DRRVR PINNG1 KPHX\" readonly>"; // CDR EM
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN VXV BNA J46 TUL J78 ABQ J18 PXR KPHX\"; readonly>"; // CDR 48
					break;
				case "PIT": // PHL-PIT // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 VINSE DEMME5 KPIT\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB HAYNZ7 KPIT\" readonly>"; // CDR 60
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DQO BELAY MORTY FOXHL RAMAY J149 SINDE LEJOY DEMME5 KPIT\" readonly>"; // CDR DQ
					result += "<br/><br/>PHLYER WEST (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KPHL MXE T456 VINSE LEJOY NESTO KPIT\" readonly>";
					result += "<br/>PHLYER WEST Alt (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KPHL PTW V12 JST NESTO KPIT\" readonly>";
					result += "<br/><br/>TEC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KPHL FJC WLKES T440 STUBN ROC BUF ERI YTOWN JESEY5 KPIT\" readonly>";
					break;
				case "PVD": // PHL-PVD // Updated 09-26-2026
					result += "<!-- Updated 09-26-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL DITCH T416 JIMEE WAVEY SHLEP HTO JORDN2 KPVD\" readonly>";
					result += "<br/><b>As of 03-01-2025 FAA pref is JORDN JORDN2 but its not on the chart. HTO JORDN2 is ok to file<\/b>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW SUZIE RAV FQM HNK WIPOR4 KPVD\" readonly>";
					result += "<br/><b>Only use if DITCH is unavailable<\/b>";
					result += "<br/><br/>TEC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KPHL RBV V123 PROUD BDR MAD GON KPVD\" readonly>";
					result += "<br/><br/>PHLYER NORTH (Max FL090)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KPHL PTW FJC T221 LAAYK T216 GON MINNK KPVD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL MXE PENSY J110 LARRI J61 PSB J49 HNK WIPOR3 KPVD\" readonly>";
					break;
				case "PWM": // PHL-PWM // Updated 09-05-2025
					result += "<!-- Updated 09-05-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL320):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL DITCH T416 JIMEE WAVEY SHIPP CCC SCOGS4 KPWM\" readonly>"; // CDR PJ
					result += "<br/><br/>West/PTW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW CHLSE T449 CFB GTOWN ALB CAM CDOGG4 KPWM\" readonly>"; // CDR RA
					result += "<br/><br/>PHYLER NORTH (Max FL070) <input style=\"width:75%\"; value=\"KPHL FJC T221 LAAYK T212 WEETS PWL CTR EEN CON NEETS KPWM\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL DITCH T416 JIMEE WAVEY SHIPP CCC SCOGS4 KPWM\"; readonly>"; // CDR PJ
					break;
				case "RDU": // PHL-RDU // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL240):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD TAQLE3 KRDU\" readonly>"; // CDR PH
					result += "<br/><br/>DQO TNL SW (Max FL230)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DQO BELAY MORTY LITME HIRCK JDUBB MELTN ALDAN4 KRDU\" readonly>";
					result += "<br/>PHLYER SOUTH 1 (Max FL060)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD ENO T224 TAPPA HOUKY TAQLE3 KRDU\" readonly>";
					result += "<br/>PHLYER SOUTH 2 (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD TAQLE3 KRDU\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI GVE HPW TYI BRADE6 KRDU\" readonly>";
					break;
				case "RIC": // PHL-RIC // Updated 06-19-2025
					result += "<!-- Updated 06-19-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD JAMIE KRIC\" readonly>"; // CDR PL
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL SPIDR5 KRIC\" readonly>"; // CDR 48
					result += "<br/><br/>PHLYER SOUTH 1 (Max FL060)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD ENO T335 TRPOD T303 JAMIE KRIC\" readonly>";
					result += "<br/>PHLYER SOUTH 2 (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD ENO T335 TRPOD T303 JAMIE KRIC\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL STOEN REEFI EMI J48 MOL SPIDR5 KRIC\"; readonly>"; // CDR 48
					break;
				case "ROC": // PHL-ROC // Updated 06-19-2025
					result += "<!-- Updated 06-19-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV TYMAN Q227 STUBN GIBBE KROC\" readonly>"; // CDR PH
					// TODO west rte
					result += "<br/><br/>PHLYER WEST (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW T447 FQM STUBN KROC\" readonly>";
					break;
				case "RSW": // PHL-RSW // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN Q75 SLOJO Q103 CYNTA SHFTY6 KRSW\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 PUPYY Q103 CYNTA SHFTY6 KRSW\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG IRQ WIGVO CYNTA SHFTY6 KRSW\" readonly>"; // CDR 48
					result += "<br/><br/>West via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q147 BURGG IRQ CYNTA SHFTY6 KRSW\" readonly>"; // CDR J6
					// result += "<br/><br/>ATLANTIC S1: <input style=\"width:75%\"; value=\"KPHL OOD TEBEE HAYDO SIE WICKE LYNUS CUMBY LOZER WHOOS WEAKK BAHAA HIBAC SHFTY6 KRSW\" readonly>";
					// result += "<br/>VACAPES S1: <input style=\"width:75%\"; value=\"KPHL OOD TEBEE HAYDO SIE B24 CORNE ECG WEAKK BAHAA HIBAC SHFTY6 KRSW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KPHL MXE BAL GVE LYH GSO CAE AMG TAY PIE JOSFF5 KRSW\" readonly>";
					break;
				case "SAN": // PHL-SAN // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 11-27-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ J78 FAM J98 SGF PER MMB FTI J18 HOGGZ LUCKI1 KSAN\" readonly>"; // CDR 6F
					result += "<br/><br/>North/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 FWA WHETT DARCY EDENS LMN HTHWY HLC J64 TBC PLNDL Q86 TTRUE LUCKI1 KSAN\" readonly>"; // CDR 64
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG FSM IRW PNH J78 PKE LUCKI1 KSAN\" readonly>"; // CDR P1
					result += "<br/><br/>North via HVE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT J60 HVE PROMT Q88 HAKMN Q73 LVELL LUCKI1 KSAN\" readonly>"; // CDR 60
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN Q66 LITTR BYP ABI J66 EWM J4 SSO J50 GBN J2 HOGGZ LUCKI1 KSAN\" readonly>"; // Based on CDR EM
					result += "<br/><br/>IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG FSM IRW PNH J78 PKE LUCKI1 KSAN\" readonly>"; // CDR P1
					result += "<br/>JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT J60 HVE PROMT Q88 HAKMN Q73 LVELL LUCKI1 KSAN\" readonly>"; // CDR 60
					result += "<br/>LMN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 FWA WHETT DARCY EDENS LMN PWE HLC J64 TBC PLNDL Q86 TTRUE LUCKI1 KSAN\" readonly>"; // CDR 64
					result += "<br/>SPI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 MCI J24 SLN J18 HOGGZ LUCKI1 KSAN\" readonly>"; // CDR 80
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP J2 HOGGZ LUCKI1 KSAN\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PSB J60 BCE BLD DAG J9 LAX SXC HUBRD1 KSAN\" readonly>";
					break;
				case "SAT": // PHL-SAT // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 AEX CAAGE QERVO3 KSAT\" readonly>"; // CDR 48
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FYLLS PXV J131 LIT TXK WINDU QERVO3 KSAT\" readonly>"; // CDR 80
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR Q85 BUMMA Q109 TEEEM AMG CABLO CEW J2 LCH CAAGE QERVO3 KSAT\" readonly>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR Q85 KAATT SESUE PANDY TWINS NOKIE MGMRY SJI J2 LCH CAAGE QERVO3 KSAT\" readonly>";
					break;
				case "SAV": // PHL-SAV // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 SESUE SOOOP KSAV\" readonly>"; // CDR PH
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK SLOJO CANTR PLZZZ KSAV\" readonly>"; // CDR 48
					result += "<br/><br/>West via HNN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR HNN BURGG CANTR PLZZZ KSAV\" readonly>"; // CDR 80
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "SDF": // PHL-SDF // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 YOCKY LEDDL1 KSDF\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR UKATS DLAMP8 KSDF\" readonly>"; // CDR 80
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 DJB RINTE DLAMP8 KSDF\"; readonly>"; // CDR 60
					break;
				case "SEA": // PHL-SEA // Updated 03-25-2026
					result += "<!-- Updated 03-25-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 03-10-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 HLN J136 MLP GLASR3 KSEA\" readonly>";
					// KPHL PTW SARAA RAV PSB J60 DJB J34 BAE HUFFR Q146 KIXCO Q142 MLP GLASR3 KSEA
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 BAE J70 AUGER HUFFR TTAIL Q140 LEWIT MLP GLASR3 KSEA\" readonly>"; // CDR RK
					// result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 FWA WHETT DARCY EDENS LMN PWE HLC J80 FQF J20 PDT CHINS5 KSEA\" readonly>"; // CDR 64
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 MCI HCT BFF BOY DNW LKT PDT CHINS5 KSEA\" readonly>"; // CDR 80
					/*
					result += "<br/><br/>HLC: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 LMN PWE HLC J80 FQF J20 PDT CHINS5 KSEA\" readonly>"; // CDR 64
					result += "<br/>PNH 2: <input style=\"width:75%\"; value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN Q66 LITTR KOMMA IRW J6 PNH ALS JNC J15 BOI PDT CHINS5 KSEA\" readonly>";
					result += "<br/>TUL 1: <input style=\"width:75%\"; value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG TUL GCK HGO J20 PDT CHINS5 KSEA\" readonly>";
					*/
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW RAV PSB J60 DJB J34 HLN J136 MLP GLASR3 KSEA\" readonly>";
					break;
				case "SFO": // PHL-SFO // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT J87 MZV DIYAP Q136 OAL INYOE DYAMD5 KSFO\" readonly>"; // Based on CDR 60
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 BAE J16 MCW J148 OAL INYOE DYAMD5 KSFO\" readonly>"; // Based on CDR RK
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG IRW PNH RSK J58 ILC J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR BW
					result += "<br/><br/>North via SLC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB GIJ DBQ VIGGR Q122 LCU J94 LLC LEGGS BDEGA4 KSFO\" readonly>";
					result += "<br/><b>As of 09-28-2026, NOPROCALT required to use .. LEGGS BDEGA4 KSFO<\/b>";
					result += "<br/>South via IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 SOPIE FSM IRW J6 AVE SERFR SERFR4 KSFO\" readonly>";
					result += "<br/><br/>South via ELP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 NIOLA MCB LCH IAH J86 BLD J92 OAL INYOE DYAMD5 KSFO\" readonly>"; // Based on CDR G2
					// result += "<br/><br/>GCK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY FLIRT J6 COLNS Q176 BUM J110 GCK J28 MLF J80 OAL INYOE DYAMD5 KSFO\" readonly>"; // CDR J6
					// result += "<br/>ONL: <input style=\"width:75%\" value=\"KPHL GAYEL Q818 WOZEE Q935 HOCKE GRB GEP ONL J148 OAL INYOE DYAMD5 KSFO\" readonly>";
					// result += "<br/>STL: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 STL J110 GCK J28 MLF J80 ILC KITTN KATTS OAL INYOE DYAMD5 KSFO\" readonly>";
					// result += "<br/>TUL 1: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q68 RAMRD ARG TUL TOTOE ALS DVC MLF J80 ILC KITTN KATTS OAL INYOE DYAMD5 KSFO\" readonly>";
					result += "<br/><br/>DELMARVA 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 MRPIT CEELY Q172 YUTEE IRQ THRSR VLKNN IRW EZEEE CIM RSK BCE ILC J80 OAL INYOE DYAMD5 KSFO\" readonly>";
					break;
				case "SLC": // PHL-SLC // Updated 10-30-2026
					result += "<!-- Updated 10-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/>PTW: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT J60 DVV EKR RACER JAZZZ1 KSLC\" readonly>"; // CDR 60
					result += "<br/>MXE: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR J80 FQF EKR RACER JAZZZ1 KSLC\" readonly>"; // CDR 80
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB J34 BAE J70 AUGER HUFFR DKOTA DDY CARTR2 KSLC\" readonly>"; // CDR RK
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN Q66 METWO BNA J46 TUL GCK HGO EKR RACER JAZZZ1 KSLC\" readonly>"; // CDR P2
					result += "<br/><br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN Q66 LITTR KOMMA IRW J6 PNH ALS JNC HELPR JAZZZ1 KSLC\" readonly>"; // CDR P2
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 BFOLO FIBER HRISN IZAAC EIC J4 ABI J66 EWM DMN GREBE J86 BAVPE BCE JAMMN5 KSLC\" readonly>"; // CDR EM
					break;
				case "SRQ": // PHL-SRQ // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN Q75 SLOJO Q103 PUPYY KYYUU LUBBR4 KSRQ\" readonly>"; // CDR PH
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 PUPYY KYYUU LUBBR4 KSRQ\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG KYYUU LUBBR4 KSRQ\" readonly>"; // CDR 48
					result += "<br/><br/>West via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ Q147 BURGG KYYUU LUBBR4 KSRQ\" readonly>"; // CDR J6
					// result += "<br/><br/><b>Non RNAV</b>";// toddo
					break;
				case "STL": // PHL-STL // Updated 11-26-2025
					result += "<!-- Updated 11-26-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL MXE PENSY J110 VHP AARCH2 KSTL\" readonly>"; // CDR PH
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB ROD VHP AARCH2 KSTL\" readonly>"; // CDR 29
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 COLNS Q176 HNN FLM PXV BOOSH3 KSTL\" readonly>"; // CDR J6
					result += "<br/><br/>NW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB J60 DJB CPONE JOT MZV UIN SKOVE LORLE3 KSTL\" readonly>"; // CDR 60
					result += "<br/><br/>North/DITCH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH LAAYK Q436 HERBA JHW Q29 KLYNE ROD VHP AARCH2 KSTL\" readonly>";
					result += "<br/>South/DQO<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DQO BELAY MORTY FOXHL OTTTO COLNS Q176 HNN FLM PXV BOOSH3 KSTL\" readonly>"; // CDR DQ
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL PTW SARAA RAV PSB J60 DJB ROD VHP AARCH2 KSTL\"; readonly>"; // CDR 29
					break;
				case "SYR": // PHL-SYR // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Max FL170):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW CHLSE T449 CFB T335 CORTA KSYR\" readonly>"; // CDR PL
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV TYMAN Q227 STENT CFB T335 CORTA KSYR\" readonly>"; // CDR PH
					result += "<br/><br/>PHLYER WEST (Max FL080)<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW FJC T221 CFB T335 SYR KSYR\" readonly>";
					break;
				case "TPA": // PHL-TPA // Updated 09-20-2025
					result += "<!-- Updated 09-20-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN Q75 TEUFL BAAMF DADES2 KTPA\" readonly>"; // CDR PH
					result += "<br/><br/>OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR EARZZ Q131 WAALT Y289 BAHAA HIBAC DADES2 KTPA\" readonly>"; // CDR KA
					result += "<br/>East/Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 PUPYY BAAMF DADES2 KTPA\" readonly>"; // CDR KA
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN VXV THRSR HONID MAATY5 KTPA\" readonly>"; // CDR 4A
					result += "<br/><br/>Full OW/ZDC Avoid<input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO SIE B24 LYNUS SILLY Y485 STERN Y493 BAHAA HIBAC DADES2 KTPA\" readonly>"; // CDR AZ
					result += "<br/><br/>ATLANTIC SOUTH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KPHL OOD TEBEE HAYDO SIE WICKE LYNUS CUMBY LOZER WHOOS WEAKK BAHAA HIBAC DADES2 KTPA\" readonly>";
					result += "<br/>NE TO FL VIA J6<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 FLIRT J6 HVQ SPAYD VXV THRSR HONID MAATY5 KTPA\" readonly>"; // CDR 6A
					result += "<br/>NE TO FL VIA J64<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW SARAA RAV J64 BURNI TYROO QUARM AIR HVQ J85 SPA BAAMF DADES2 KTPA\" readonly>"; // CDR 64
					result += "<br/>NE TO FL VIA Q480<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL MXE PENSY J110 AIR HVQ J85 SPA BAAMF DADES2 KTPA\" readonly>"; // CDR 80
					// result += "<br/>VACAPES SOUTH 1: <input style=\"width:75%\"; value=\"KPHL OOD TEBEE HAYDO SIE B24 CORNE ECG ADUCI BAHAA HIBAC DADES2 KTPA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPHL STOEN Q75 GVE SLOJO FLYNT CYNTA TAY LAL BRDGE BRDGE9 KTPA\" readonly>";
					break;

// VPS skipped

				case "YUL": // PHL-YUL // Updated 06-24-2026
					result += "<!-- Updated 06-24-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH LLUND BIZEX Q133 PBERG CARTR5 CYUL\" readonly>"; // CDR PJ
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL PTW CHLSE T449 CFB T335 SYR ART IMPAC4 CYUL\" readonly>"; // CDR SY
					break;
				case "YYZ": // PHL-YYZ // Updated 06-24-2026
					result += "<!-- Updated 06-24-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL PTW SARAA RAV PSB WOZEE LINNG3 CYYZ\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPHL DITCH LUIGI HNNAH Q450 JFK GAYEL Q818 WOZEE LINNG3 CYYZ\" readonly>"; // CDR 95
					break;
			/* Latin Dest */
				case "AUA": // PHL-AUA // Updated 12-27-2026
					result += "<!-- Updated 12-27-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO SIE B24 LYNUS SILLY Y494 HOBOH Y488 SAUCR L453 ASIVO CDO UT19 BEROX TNCA\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR SKARP Y327 IDOLS CARPX AR3 CASPR Y307 NUCAR Y374 RUMFO Y298 KNSLY Y398 JOSES UA315 VESKA TNCA\" readonly>";
					break;
				case "GCM": // PHL-GCM // Updated 12-27-2026
					result += "<!-- Updated 12-27-2026 P -->";
					result += "<br/><br/><b>Standard Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPHL STOEN Q75 GSO Q83 WOPNR Q93 MCLAW Y442 FUNDI UM335 ALVEK UM328 UCL UZ313 LACET UL465 GCM MWCR\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPHL OOD TEBEE HAYDO TRPOD Q409 CRPLR BGBRD Q101 SKARP Y313 IDOLS JAZZI Y319 URSUS UL780 ULBAS UM330 GCM MWCR\" readonly>";
					break;
				case "STI":  // PHL-STI // Updated 08-22-2026
					// TODO 
					result += "<!-- Updated 08-22-2026 P -->";
					result += "<br/><br/><input style=\"width:75%\" value=\"\" readonly>";
					break;
			}
		break; // End of PHL

		case "PHX":
			result = phx_departures(arvl, tail, ac_type, result);
			break; // End of PHX

// PIH skipped

		case "PIT":
			switch(arvl) {
				case "CLT": // PIT-CLT // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL320):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT AHTIY BURGS HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT JST PYTON GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT DILNE APE FLM SKYWA FILPZ7 KCLT\" readonly>"; // Based on CDR W1
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT AHTIY BURGS RANDE HVQ LNDIZ KCLT\" readonly>";
					break;
				case "DFW": // PIT-DFW // Updated 12-12-2025
					result += "<!-- Updated 12-12-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT AHTIY BURGS HNN RAMRD Q68 LITTR FEWWW BRDJE5 KDFW\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT DILNE APE VHP J24 STL J8 SGF FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT AHTIY BURGS HVQ VXV GQO SQS YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>DFW WEST: <input style=\"width:75%\" value=\"KPIT BURGS HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT DILNE TVTRN VHP J24 STL RZC FSM FINGR9 KDFW\" readonly>";
					break;
				case "LAX": // PIT-LAX // Updated 01-23-2026
					result += "<!-- Updated 01-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPIT BSV MAYZE CPONE JOT J87 MZV WELKY Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT BSV MAYZE CPONE JOT J60 HVE PROMT Q88 HAKMN ANJLL4 KLAX\" readonly>"; // CDR P1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT AIR J80 MCI J24 SLN J102 ALS J44 RSK J64 TBC JASSE Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><br/>North via EKR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT BSV MAYZE CPONE JOT J60 IOW LEONG Q114 AYOLE SNY J100 EKR KIMMR Q96 GUNTR LAKRR Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>South via EWM<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT AHTIY BURGS HVQ Q68 LITTR BYP ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>IIU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT AHTIY BURGS HNN IIU J78 FAM J98 SGF HUSKA TOTOE Q176 CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					break;
				case "MIA": // PIT-MIA // Updated 01-23-2026
					result += "<!-- Updated 01-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT CKB COBBE DANCO Q103 SLOJO EFFAY Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT JST PYTON Q129 YERBA SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT DILNE APE FLM ENGRA Q65 LORNN THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT CKB PSK CLT CAE GURGE ISUZO WOPNR KENLL OMN KMIA\" readonly>";
					break;
				case "ORD": // PIT-ORD // Updated 08-25-2025
					result += "<!-- Updated 08-25-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT BSV WEEVR Q62 WATSN WATSN4 KORD\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT EWC YARRK Q436 KAYYS WYNDE3 KORD\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT AHTIY BURGS HNN FLM HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR S1
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPIT EWC FNT WYNDE3 KORD\" readonly>";
					break;
				case "PHL": // PIT-PHL // Updated 12-11-2026
					result += "<!-- Updated 12-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT JST BOJID4 KPHL\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT EWC WOMBT PSB BOJID4 KPHL\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPIT MGW MAULS Q34 GVE PAATS4 KPHL\" readonly>"; // CDR S1
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KPIT PSB BUNTS3 KPHL\" readonly>";
					break;
				case "PHX": // PIT-PHX // Updated 10-11-2025
					result += "<!-- Updated 10-11-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 10-11-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPIT DILNE TVTRN ROD VHP J110 BUM Q176 CIM J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT APE ROD JOT J60 LNK J146 GLD PUB J64 RSK J10 FLG MAIER BRUSR1 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT AGC BURGS HVQ Q68 LITTR TXK J42 ABI J66 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>BUM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT AHTIY BURGS HNN Q176 TOTOE FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>FAM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT AHTIY BURGS HNN IIU J78 FAM J98 SGF PER MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>IRK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPIT DILNE TVTRN ROD SNKPT Q42 LCOLN IRK J96 CIM ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPIT DILNE TVTRN ROD PXV FAM J78 ZUN BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of PIT

		case "PNS":
			switch(arvl) {
				case "CLT": // PNS-CLT // Updated 04-30-2026
					result += "<!-- Updated 04-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 04-30-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPNS PENSI MGM BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPNS CATLN VUZ TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPNS CEW MCN PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPNS CEW DEFUN SAV CHECR STOCR7 KCLT\" readonly>";
					break;
				case "DFW": // PNS-DFW // Updated 12-11-2026
					result += "<!-- Updated 12-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPNS PENSI V198 LOXLY SJI AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPNS CEW PIGON VUZ J41 MEM LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><b>Check ldg wgt if sent:  KPNS MEI SQS FEWWW SEEVR4 KDFW<\/b>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPNS PENSI V198 LOXLY SJI J2 LSU LCH IAH CWK GUTZZ BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KPNS SJI MCB AEX GGG YEAGR4 KDFW\" readonly>";
					break;
			}
		break; // End of PNS

// PSM skipped

		case "PSP":
			switch(arvl) {
				case "DFW": // PSP-DFW // Updated 09-14-2025
					result += "<!-- Updated 09-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPSP HWRRD1 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPSP HWRRD1 EED J8 GUP J72 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>DFW BGTOE: <input style=\"width:75%\" value=\"KPSP HWRRD1 BLH J169 TFD J50 ELP FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST: <input style=\"width:75%\" value=\"KPSP HWRRD1 BLH J169 TFD J50 ELP J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPSP CATH1 PSP V370 TNP PKE DRK J78 ABQ J72 TXO UKW8 KDFW\" readonly>";
					break;
				case "LAS": // PSP-LAS // Updated 09-22-2025
					result += "<!-- Updated 09-22-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPSP HWRRD1 FUSBL TNP RNDRZ4 KLAS\" readonly>";
					result += "<br/><b>For all route restrictions, see <a href=\"https://laartcc.org/document/required-internal-routes\" target=\"_blank\">ZLA Required Routes<\/a> Section 5.4<\/b>";
					break;
				case "ORD": // PSP-ORD // Updated 09-17-2025
					result += "<!-- Updated 09-17-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-17-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPSP HWRRD1 EED J236 TBC J64 RSK J44 ALS J102 SLN J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPSP HWRRD1 ZELMA Q73 GUNTR Q96 KIMMR CHE LAR J157 BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPSP HWRRD1 BLH J169 TFD J50 SSO J4 EWM J26 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPSP HWRRD1 BLH J169 TFD J50 SSO J4 EWM J66 BGS SPS TUL J98 SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPSP CATH1 PSP V370 TNP PKE J96 IRK BDF8 KORD\" readonly>";
					break;
				case "PHX": // PSP-PHX // Updated 02-20-2026
					result += "<!-- Updated 02-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPSP HWRRD1 BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><br/>MOJAVE EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPSP TRM BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>PHX NO J92<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPSP TRM BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPSP TRM V137 IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					break;
			}
		break; // End of PSP

// PUB skipped

		case "PVD":
			switch(arvl) {
				case "CLT": // PVD-CLT // Updated 09-27-2026
					result += "<!-- Updated 09-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPVD PUT NELIE Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD JUMPR RIFLE HEADI Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR T7
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM Q822 GONZZ Q29 JHW FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR 29
					result += "<br/><br/>NE TO ATL CLT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR HNK J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR N4
					result += "<br/>ZBW VIA HTO ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD JUMPR RIFLE HEADI Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR T7
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KPVD PUT NELIE Q75 GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DCA": // PVD-DCA // Updated 03-11-2026
					result += "<!-- Updated 03-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPVD JUMPR RIFLE Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPVD PUT NELIE Q75 MXE CLIPR3 KDCA\" readonly>"; // CDR PB
					result += "<br/><br/>West via PSB<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM SYR J59 PSB SKILS5 KDCA\" readonly>"; // CDR Y5
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/><br/>DC N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM SYR J59 PSB SKILS5 KDCA\" readonly>";
					result += "<br/>DC N 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPVD JUMPR RIFLE Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>ZBW CZU TO ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM PUPPY MEMMS PSB SKILS5 KDCA\" readonly>";
					break;
				case "ORD": // PVD-ORD // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPVD PUT CTR CAM Q822 FNT WYNDE3 KORD\" readonly>"; // CDR PJ
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM PAGER NOVON KENLU NOSIK ZOHAN OBSTR WYNDE3 KORD\" readonly>"; // CDR 3N
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT BAF Q480 CANDR RAV Q62 WATSN WATSN4 KORD\" readonly>"; // CDR A6
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAN KENPA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM ARNII Q816 GOATR WOZEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM NOVON KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM NOVON SIKBO KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM BUGSY RADEN KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM ARNII Q816 GOATR WOZEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM ARNII Q816 GOATR WOZEE NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM PAGER NOVON SIKBO NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM PAGER NOVON KENLU NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM BUGSY LETAK NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>LAKE ERIE WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT CTR CAM Q822 GONZZ FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPVD PUT BAF Q480 CANDR RAV Q62 WATSN WATSN4 KORD\" readonly>";
					break;
			}
		break; // End of PVD

		case "PVU":
			switch(arvl) {
				case "DFW": // PVU-DFW // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 04-13-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KPVU DITTI1 DAHLI HVE DVC CIM PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPVU DITTI1 TCH J154 AUTIM GLL BBULL Q150 EXHAS GCK MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPVU DITTI1 DAHLI HVE RSK J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>NE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPVU DITTI1 TCH J154 OCS LAR MOCTU Q148 BVO TUL HITUG SEEVR4 KDFW\" readonly>";
					break;
			}
		break; // End of PVU

		case "PWM":
			switch(arvl) {
				case "CLT": // PWM-CLT // Updated 07-11-2026
					result += "<!-- Updated 07-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPWM RBELA1 NELIE Q75 GVE AIROW CHSLY9 KCLT\" readonly>"; // CDR PJ
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM RBELA1 CCC Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>"; // CDR T7
					result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER HNK J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>"; // CDR N4
					result += "<br/><br/>NE TO ATL CLT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER HNK J49 PSB HACKS HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>ZBW VIA HTO ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM RBELA1 CCC Q97 SAWED GUILD Q409 OKNEE MLLET6 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KPWM CAM ALB BIZEX Q75 GVE LYH MAJIC1 KCLT\" readonly>";
					break;
				case "DCA": // PWM-DCA // Updated 07-03-2026
					result += "<!-- Updated 07-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL360):</b>";
					result += "<br/><input class=\"cdr_input\" style=\"width:75%\" value=\"KPWM RBELA1 CCC TOPRR Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>"; // CDR PJ
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPWM RBELA1 NELIE Q75 MXE CLIPR3 KDCA\" readonly>"; // CDR PB
					// result += "<br/>West via PSB<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 CAM PUPPY MEMMS PSB SKILS5 KDCA\" readonly>"; // CDR PM
					// result += "<br/><input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER SYR J59 PSB SKILS5 KDCA\" readonly>"; // CDR Y5
					result += "<br/><br/>DC NORTH<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER SYR J59 PSB SKILS5 KDCA\" readonly>"; // CDR Y5
					result += "<br/>DC NORTH 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPWM RBELA1 CCC TOPRR Q167 ZIZZI KNUKK ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/>ZBW CZU TO ZDC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 CAM PUPPY MEMMS PSB SKILS5 KDCA\" readonly>"; // CDR PM
					break;
				case "DFW": // PWM-DFW // Updated 07-11-2026
					result += "<!-- Updated 07-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPWM RBELA1 BAF Q406 BWZ J6 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR PJ
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER CAM Q822 DERLO Q907 SVM JOT IRK J26 ICT HOFFF VKTRY2 KDFW\" readonly>";
					// TODO SOUTH
					result += "<br/><br/>DFW SEEVR 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM RBELA1 BAF Q406 BWZ J6 HVQ Q68 RAMRD IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>ZBW VIA HNK ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM BAUER HNK J49 PSB HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>ZBW VIA SYR ESCAPE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER CAM Q822 GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					break;
				case "LGA": // PWM-LGA // Updated 07-23-2026
					result += "<!-- Updated 07-23-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL280):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER CAM ALB VADDR1 KLGA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPWM RBELA1 JJIMY NELIE VADDR1 KLGA\" readonly>";
					break;
				case "PHL": // PWM-PHL // Updated 12-08-2025
					result += "<!-- Updated 12-08-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KPWM RBELA1 CCC MANTA Q439 BRIGS JIIMS4 KPHL\" readonly>"; // CDR PJ
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 BAUER ALB DNY SPUDS7 KPHL\" readonly>"; // CDR D1
					result += "<br/>West via PSB<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KPWM HSKEL4 SYR J59 PSB BOJID4 KPHL\" readonly>";
					result += "<br/><br/>TEC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KPWM CLOWW WITNY HFD MAD BEADS T320 BRIGS V184 OOD KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KPWM ALB T291 LAAYK LVZ ETX PTW KPHL\"; readonly>";
					result += "<br/><input style=\"width:75%\"; value=\"KPWM GDM T315 HFD MAD BEADS T320 BRIGS ACY V184 OOD KPHL\"; readonly>";
					break;
			}
		break; // End of PWM

		case "RAP":
			switch(arvl) {
				case "CLT": // RAP-CLT // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KRAP RAP J151 STL ENL PXV SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRAP RAP J82 FSD J16 MCW MONNY BDF ERECO FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRAP BFF SNY GLD J182 RZC ARG BNA TAZZA FILPZ7 KCLT\" readonly>";
					break;
				case "DFW": // RAP-DFW // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 04-13-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KRAP RAP GCK MMB MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRAP RAP ONL LNK EMP TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>West/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRAP RAP BFF HGO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>SW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRAP RAP J17 CYS DBL MTJ RSK J15 CME GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of RAP

		case "RDM":
			switch(arvl) {
				case "DFW": // RDM-DFW // Updated 04-13-2026
					result += "<!-- Updated 04-13-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 04-13-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KRDM DSD BOI BYI Q154 KENTO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDM DSD BOI J163 OCS J20 FQF GCK MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDM KOATA REO J523 BCE GUP J72 ABQ J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					break;
			}
		break; // End of RDM

		case "RDU":
			switch(arvl) {
				case "CLT": // RDU-CLT // Updated 07-20-2025
					result += "<!-- Updated 07-20-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL220):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU CATAR SDAIL CHSLY9 KCLT\" readonly>";
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU HOOKZ5 DAWTS OKNEE MLLET6 KCLT\" readonly>"; // CDR 41
					result += "<br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU OXFRD5 CARML AIROW CHSLY9 KCLT\" readonly>"; // CDR XF
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU CATAR LIB MAJIC1 KCLT\" readonly>";
					break;
				case "DCA": // RDU-DCA // Updated 07-20-2025
					result += "<!-- Updated 07-20-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU BEXGO5 BOUSY WAVES CAPSS4 KDCA\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU HURIC4 FEBEL ORF TRPOD T335 LAFLN DEALE3 KDCA\" readonly>"; // CDR HR
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU LWOOD5 DBRAH DEBZZ TRUPS5 KDCA\" readonly>"; // CDR LW
					break;
				case "DFW": // RDU-DFW // Updated 02-07-2026
					result += "<!-- Updated 02-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BURGG MEMFS LIT FEWWW SEEVR4 KDFW\" readonly>"; // CDR D1
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ LGC MEI MHZ MLU YUYUN BEREE3 KDFW\" readonly>";
					// result += "<br/>South: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BURGG Q22 CATLN MCB J50 AEX PNUTS BEREE3 KDFW\" readonly>";
					// South TODO
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU PACK9 SHPRD SOT VXV BNA MEM LIT FINGR9 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BEREE N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BURGG MEMFS LIT FEWWW BRDJE5 KDFW\" readonly>";
					result += "<br/>DFW BEREE S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BURGG MEMFS LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>DFW EAST 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 1 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW SEEVR 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN WHINY4 KDFW\" readonly>";
					break;
				case "LAX": // RDU-LAX // Updated 08-29-2026
					result += "<!-- Updated 08-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 08-29-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD VXV BNA J46 ARG IRW J78 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU LWOOD5 DANCO ZIEBR Q108 IIU ENL BUM Q176 CIM J96 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD VXV BAZOO Q66 LITTR BYP ABI J66 EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><b>If Jackal sua active:  ..  EWM J4 SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North via HLC<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU LWOOD5 DANCO ZIEBR Q108 IIU J8 STL J24 MCI J80 HLC SKWYR Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/>South via IRQ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU HOOKZ5 DAWTS FLO IRQ THRSR VLKNN Q30 IZAAC TXK J42 ABI J66 EWM J4 SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					// result += "<br/>North via MCI: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BWG FAM MCI J80 DBL CHESZ Q88 HAKMN ANJLL4 KLAX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KRDU PACK9 SHPRD VXV J46 TUL EZEEE FTI J8 EED TNP BASET5 KLAX\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>FDRER<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC EIC J4 ABI EWM J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>HNKER 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER CNX J74 SJN J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>HNKER 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER CNX J74 SJN J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>JCT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>PNH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ THRSR VUZ J14 PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/>PNH 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ THRSR VUZ J14 PNH J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					break;
				case "MIA": // RDU-MIA // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU ROZBO5 ROZBO GARIC SPOOF Y313 HOAGG BNFSH3 KMIA\" readonly>"; // CDR AR
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU ROZBO5 ROZBO SLITT SMPRR ELMSZ Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD SPA ODF THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>MIA VIA MOGAE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU ROZBO5 ROZBO SLITT SMPRR ELMSZ Q97 EBAYY MOGAE BNFSH3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU HOOKZ5 DAWTS MRPIT Q409 ISUZO BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";result += "<br/><br/><b>CDRS</b>"; // Verified with ATCSCC on 01-29-2026
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU PACK9 ROZBO CHS SAV CRG OMN ANNEY4 KMIA\" readonly>";
					result += "<br/>00<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KRDU ROZBO5 ROZBO SLITT SMPRR ELMSZ Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>43<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KRDU ROZBO5 ROZBO MRPIT CAKET Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>49<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KRDU HOOKZ5 DAWTS MRPIT Q409 ISUZO BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>"; // NE TO FL VIA Q409
					result += "<br/>AR<span style=\"color:green\"> (Ok to File)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KRDU ROZBO5 ROZBO GARIC SPOOF Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>HR<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KRDU HURIC4 FEBEL SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>ML<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KRDU ROZBO5 ROZBO SLITT SMPRR ELMSZ Q97 EBAYY MOGAE BNFSH3 KMIA\" readonly>"; // MIA VIA MOGAE
					result += "<br/>SH<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BURGG QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					break;
				case "ORD": // RDU-ORD // Updated 02-07-2026
					result += "<!-- Updated 02-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DOOGE Q93 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU LWOOD5 DBRAH GEFFS J149 FWA WATSN4 KORD\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD VXV J46 BNA J45 STL TRTLL6 KORD\" readonly>";
					result += "<br/><br/>North via JST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU OXFRD5 HARVY THEOO Q129 PYTON JST EWC J64 FWA WATSN4 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU PACK9 SHPRD PSK BKW HNN ROD J149 FWA KORD\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>ORD EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU OXFRD5 CARML MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD FWA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU OXFRD5 CARML MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO VEECK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD CLAWD HVQ BIGLE PSKUR WEEVR Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/>ORD NO VEECK WATSN 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD CLAWD HVQ WWSHR RRONS KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD OXI ROYKO 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD HMV DOOGE ZIEBR Q108 IIU PXV FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/>ORD PAITN WATSN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU OXFRD5 CARML MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					break;
				case "ORF": // RDU-ORF // Updated 12-24-2026
					result += "<!-- Updated 12-24-2026 P -->";
					result += "<br/><br/><b>Div Recovery (Avg FL150):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU HURIC4 HURIC NUTZE KOHLS1 KORF\" readonly>";
					break;
				case "PHL": // RDU-PHL // Updated 02-07-2026
					result += "<!-- Updated 02-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU OXFRD5 CARML BBDOL PAATS4 KPHL\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU HURIC4 FEBEL GUILD SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>"; // CDR 01
					result += "<br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD CLAWD HVQ AIR JST BOJID4 KPHL\" readonly>"; // Based on CDR SH
					// result += "<br/><br/>East via ORF<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU HOOKZ5 DAWTS RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>"; // CDR HK
					// result += "<br/><br/>AFP Escape: <input style=\"width:75%\" value=\"KRDU T398 MANGE HPW OTT KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU OXFRD5 CARML BBDOL PAATS4 KPHL\" readonly>"; // CDR 00
					result += "<br/><input style=\"width:75%\" value=\"KRDU PXT KPHL\" readonly>";
					break;
				case "PHX": // RDU-PHX // Updated 02-07-2026
					result += "<!-- Updated 02-07-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 02-07-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD VXV J46 TUL MMB FTI J244 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU OXFRD5 CARML MOL J24 FLM GBEES Q176 TOTOE FTI BUKKO ZUN EAGUL6 KPHX\" readonly>"; // CDR XF
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BURGG MEMFS TXK FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>"; // CDR SH
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC TXK J42 FUZ J4 EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>IRW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD BURGG MEM FSM IRW J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>FDRER<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC EIC J4 ABI EWM DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>HNKER 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER TXO J72 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>HNKER 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC SUTTN J52 TXK BYP UKW HNKER TXO J72 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>JCT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR JCT FST ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>LEV WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ MGMRY SJI LEV BOWFN HOODO PSX CARTI HFMAN DLF KOBLE MRF ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>PNH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ THRSR VUZ J14 PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>PNH 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRDU SHPRD4 SHPRD DEBIE IPTAY CHOPZ THRSR VUZ J14 PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					break;
			}
		break; // End of RDU

// RFD skipped

		case "RIC":
			switch(arvl) {
				case "CLT": // RIC-CLT // Updated 02-18-2026
					result += "<!-- Updated 02-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route: (Avg FL280)</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRIC KALLI7 READE AIROW CHSLY9 KCLT\" readonly>"; // CDR 00
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC HPW TYI TORQD MLLET6 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE LYH PSK CITUS PARQR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRIC READE7 LYH MAJIC1 KCLT\" readonly>";
					result += "<br/><br/>CLT NO CHSLY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC HOUKY MAZON BEETN JIMAR DEEEZ Q409 OKNEE MLLET6 KCLT\" readonly>";
					result += "<br/>CLT NO FILPZ PARQR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC HOUKY MAZON BEETN JIMAR DEEEZ Q409 OKNEE MLLET6 KCLT\" readonly>";
					break;
				case "DFW": // RIC-DFW // Updated 02-18-2026
					result += "<!-- Updated 02-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/></span><input class=\"cdr_input\" style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\">Verify MLW okay if sent DCT IZAAC just after departure<\/b>";
					result += "<br/><b>As of 2025-09-13 CDR 51 is Coord Rqd but its the best rte and Ive always rcvd permission when asking for it<\/b>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE LYH PSK ALEAN Q66 LITTR FEWWW SEEVR4 KDFW\" readonly>"; // CDR 51
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>"; // CDR D2
					result += "<br/><br/>North via PXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL J24 HVQ J8 IIU PXV J131 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRIC READE7 LYH PSK HMV GQO HAB SQS YEAGR4 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BEREE N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI BURGG MEMFS LIT FEWWW BRDJE5 KDFW\" readonly>";
					result += "<br/>DFW BEREE S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI BURGG MEMFS LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>DFW EAST 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 1 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI Q52 CHOPZ MGMRY CATLN Q56 HRV KCEEE TKNIQ MOLLR CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI Q52 CHOPZ THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ SOCKK4 KDFW\" readonly>";
					result += "<br/>DFW EAST 2 S<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI Q52 CHOPZ THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW SEEVR 1 N<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 SANNY COLZI AWYAT Q52 CHOPZ THRSR VLKNN Q30 IZAAC YUYUN WHINY4 KDFW\" readonly>";
					break;
				case "MIA": // RIC-MIA // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRIC HOUKY MAZON KOHLS SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRIC HOUKY MAZON KOHLS Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 00
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 DRAIK Q75 GSO Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>"; // CDR 50
					result += "<br/><br/>West via ATL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 DRAIK Q75 GSO SPA ODF GSU HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>MIA VIA MOGAE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC HOUKY MAZON KOHLS Q97 EBAYY MOGAE BNFSH3 KMIA\" readonly>";
					result += "<br/>NE TO FL VIA Q409<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC HOUKY MAZON GUILD Q409 ISUZO BULZI Q81 ENDEW BROMO FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // RIC-ORD // Updated 10-18-2026
					result += "<!-- Updated 10-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL GEFFS J149 ROD WATSN4 KORD\" readonly>"; // CDR 00
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL LEJOY Q178 LEPEW WEEVR Q62 WATSN WATSN4 KORD\" readonly>"; // CDR C3
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR C6
					result += "<br/><br/>North via GRR<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL LEJOY Q178 LEPEW RRONS KAYYS WYNDE3 KORD\" readonly>"; // CDR C4
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>ORD EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD FWA<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>ORD NO VEECK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL LEJOY Q178 LEPEW WEEVR Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/>ORD NO VEECK WATSN 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL LEJOY Q178 LEPEW RRONS KAYYS WYNDE3 KORD\" readonly>";
					result += "<br/>ORD OXI ROYKO 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL J24 HVQ J78 PXV FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/>ORD PAITN WATSN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRIC KALLI7 READE MOL J24 FLM HEVAN BONNT VEECK5 KORD\" readonly>";
					break;
			}
		break; // End of RIC

		case "RNO":
			switch(arvl) {
				case "DFW": // RNO-DFW // Updated 03-24-2026
					result += "<!-- Updated 03-24-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 03-24-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KRNO ZEFFR9 PESKE MVA JSICA Q130 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRNO ZEFFR9 BLKJK LLC J32 BAM J154 TCH J56 CHE FQF J20 LAA TOTOE MMB J98 IRW IBAKE VKTRY2 KDFW\" readonly>";
					result += "<br/>South/ZLC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRNO ZEFFR9 PESKE OAL J92 BLD J72 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South via ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRNO ZEFFR9 PESKE OAL J92 BLD J72 PGS INW J86 ELP J50 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>DFW WEST: <input style=\"width:75%\" value=\"KRNO ZEFFR9 PESKE MVA MLF J28 ICT TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRNO RENO1 FMG J92 BLD J72 TXO TURKI UKW8 KDFW\" readonly>";
					break;
				case "PHX": // RNO-PHX // Updated 02-08-2026
					result += "<!-- Updated 02-08-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRNO ZEFFR9 PESKE SHUFL Q13 WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRNO ZEFFR9 BLKJK MACUS Q124 WAATS JNC J15 RSK GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRNO ZEFFR9 DARBI FRA EHF J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRNO ZEFFR9 DARBI FRA EHF J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRNO RENO1 FMG J92 BLD COYOT5 KPHX\" readonly>";
					break;
			}
		break; // End of RNO

		case "ROC":
			switch(arvl) {
				case "CLT": // ROC-CLT // Updated 01-30-2026
					result += "<!-- Updated 01-30-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KROC BURST HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KROC GEE SFK J220 AML GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KROC JHW DJB APE HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>West via ROD<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KROC JHW DJB ROD FLM SKYWA FILPZ7 KCLT\" readonly>";
					break;
				case "DFW": // ROC-DFW // Updated 02-08-2026
					result += "<!-- Updated 02-08-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-08-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KROC BURST JHW Q29 CREEP KURTZ PXV J131 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KROC BURST JHW J554 GIJ RBS J19 STL FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KROC BURST FOXEE Q145 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>South via VUZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KROC BURST FOXEE Q145 KONGO VXV VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					break;
				case "ORD": // ROC-ORD // Updated 01-25-2026
					result += "<!-- Updated 01-25-2026 P -->";
					result += "<br/><input style=\"width:75%\" value=\"KROC AIRCO DERLO Q822 FNT WYNDE3 KORD\" readonly>"; // CDR P1
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KROC BURST JHW DJB WEEVR Q62 WATSN WATSN4 KORD\" readonly>"; // CDR S1
					result += "<br/><br/>LAKE ERIE WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KROC BURST RAAKK Q436 KAYYS WYNDE3 KORD\" readonly>"; // CDR W1
					result += "<br/>ORD PAITN WATSN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KROC AIRCO DERLO Q935 HOCKE GRB SHIKY FYTTE7 KORD\" readonly>";
					break;
			}
		break; // End of ROC

// ROW skipped
// RST skipped

		case "RSW":
			switch(arvl) {
				case "CLT": // RSW-CLT // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO TWINS PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 VIYAP CHECR STOCR7 KCLT\" readonly>"; // CDR V0
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 JAMIZ Q118 JOHNN BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS AR16 SEELO OGGRE Y436 PITRW STOCR7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KRSW ORL CRG SAV FLO RASLN1 KCLT\" readonly>";
					break;
				case "DCA": // RSW-DCA // Updated 06-26-2026
					result += "<!-- Updated 06-26-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW CSHEL8 VIYAP Q87 RAYVO Q113 AARNN WAVES CAPSS4 KDCA\" readonly>"; // CDR V0
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS GRUBR Y299 SEELO GARIC RANAY TANJA WAVES CAPSS4 KDCA\" readonly>"; // CDR L0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>"; // CDR C2
					result += "<br/><br/>West via VXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 JAMIZ Q118 THRSR SMTTH Q67 TONIO Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS PELCN ROWSY Y494 SILLY LYNUS B24 DASHA ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/><br/>FL TO NE 1 <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>"; // CDR C2
					result += "<br/>FL TO NE 2 <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\"; value=\"KRSW CSHEL8 JAMIZ Q118 THRSR BOBBD TONIO Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>FL TO NE 4 <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\"; value=\"KRSW CSHEL8 LENDS OGGRE Y436 PITRW SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/>FL TO NE 5 <span style=\"color:red\">(Coord Req)</span>: <input style=\"width:75%\"; value=\"KRSW CSHEL8 CAMJO IRQ KELLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					break;
				case "DFW": // RSW-DFW // Updated 11-25-2026
					result += "<!-- Updated 11-25-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW MOOKY BAGGS Y290 BLVNS Q105 HRV J58 AEX PNUTS WHINY4 KDFW\" readonly>"; // CDR M0
					result += "<br/><b>Y280: <\/b><input style=\"width:21em\" value=\"KRSW MOOKY REMIS Y280 REDFN Q105 HRV\" readonly> ..";
					// result += "<br/><b style=\"color:orange\">FAA pref rte triggers KZ_FRA_SEGMENT bc it cuts the corner through ZMA but you can ignore it<\/b>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 JAWJA CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR J0
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 JAWJA Q116 VLKNN YAALL J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW MARCI M580 MINOW HRVLK KELPP LCHLH MUSYL IAH CRIED BEREE3 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "LGA": // RSW-LGA // Updated 09-30-2025
					result += "<!-- Updated 09-30-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW CSHEL8 VIYAP Q87 HURTS PROUD2 KLGA\" readonly>";
					result += "<br/><br/>OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS GRUBR Y299 SEELO GARIC Q107 HURTS PROUD2 KLGA\" readonly>"; // CDR L0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR C2
					result += "<br/><br/>East/Full OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS ROWSY Y494 YAALE Y495 OWENZ FATON HOFFI KEYED EEGOR PRENO KLGA\" readonly>"; // CDR DW
					// result += "<br/>FLORIDA TO NE 1: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>";
					// result += "<br/>FLORIDA TO NE 4 (Atlantic Rte): <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS OGGRE Y436 PITRW LCAPE Q87 HURTS PROUD2 KLGA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>"; //TODDO
					break;
					break;
				case "MIA": // RSW-MIA // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Diversion Recovery (Avg FL090):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW BARBN FROGZ FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // RSW-ORD // Updated 05-11-2026
					result += "<!-- Updated 05-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW CSHEL8 JAMIZ Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR J0
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 HEPAR WIGVO IRQ SPA J83 APE J178 FWA WATSN4 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 JAWJA Q116 DEEDA VUZ J151 FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>West/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW MOOKY REMIS Y280 REDFN Q105 HRV MCB J35 RUSLR FTZ TRTLL6 KORD\" readonly>";
					// result += "<br/><br/>FL TO OHIO VALLEY: <input style=\"width:75%\" value=\"KRSW CSHEL8 JAMIZ Q118 THRSR VARNM GLAZR HOPAP VOSTK HEVAN BONNT VEECK5 KORD\" readonly>";
					break;
				case "PHL": // RSW-PHL // Updated 09-07-2025
					result += "<!-- Updated 09-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW CSHEL8 VIYAP Q87 JROSS Q135 RREGG Q117 SAWED Q97 ZJAAY JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS PELCN Y309 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>"; // CDR L0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR C2
					result += "<br/><br/>ATLANTIC NORTH 1: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS PELCN ROWSY OTTNG HAAYY WICKE DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/>WATRS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS PELCN ROWSY Y494 SILLY LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>FL TO NE 1: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>FL TO NE 2: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO Q99 HEPAR WIGVO IRQ BURGG Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>FL TO NE 3: <input style=\"width:75%\" value=\"KRSW CSHEL8 CAMJO TWINS SPA J83 APE JST BOJID4 KPHL\" readonly>";
					result += "<br/>FL TO NE 4: <input style=\"width:75%\" value=\"KRSW CSHEL8 LENDS OGGRE PITRW LCAPE ALWZZ OGRAE Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					break;
				case "TPA": // RSW-TPA // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					result += "<br/><br/><b>Diversion Recovery (Avg FL100):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRSW CSHEL8 CSHEL BLFRG BLFRG3 KTPA\" readonly>";
					break;
			}
		break; // End of RSW

		case "SAN":
			switch(arvl) {
				case "CLT": // SAN-CLT // Updated 12-08-2025
					result += "<!-- Updated 12-08-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 03-17-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 ABQ J6 IRW FSM ARG J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL EED J236 TBC J64 RSK J110 BUM J112 FAM TINGS RAMRD SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 SSO EWM J66 FUZ UIM ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					break;
				case "DFW": // SAN-DFW // Updated 12-12-2026
					result += "<!-- Updated 12-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>"; // CDR DG
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 SJN J74 TXO TURKI VKTRY2 KDFW\" readonly>"; // CDR UK
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BGTOE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN GBN J50 ELP FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW BOOVE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN TGOLD PXR J18 SJN J74 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW VKTRY<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN GBN J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN GBN J50 ELP J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN GBN J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSAN MZB J2 GBN J50 SSO J4 INK ACT YEAGR4 KDFW\" readonly>";
					break;
				case "LAS": // SAN-LAS // Updated 01-14-2026
					result += "<!-- Updated 01-14-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/>West Flow/Rwy 27<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN PADRZ2 CHKNN SEBBY YELAH MISEN RNDRZ4 KLAS\" readonly>";
					result += "<br/>East Flow/Rwy 9<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ECHOO2 SLI SEBBY YELAH MISEN RNDRZ4 KLAS\" readonly>";
					result += "<br/><b style=\"color:orange\">Max FL290 for all flights from SCT Tracon to L30, see <a href=\"https://laartcc.org/document/required-internal-routes\" target=\"_blank\">ZLA Required Routes<\/a> Section 5.4<\/b>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/>West Flow/Rwy 27: <input style=\"width:75%\" value=\"KSAN PEBLE6 SXC LAX DAG LARKK1 KLAS\" readonly>";
					result += "<br/>East Flow/Rwy 9: <input style=\"width:75%\" value=\"KSAN FALCC1 SLI POM DAG LARKK1 KLAS\" readonly>";
					break;
				case "LAX": // SAN-LAX // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL100):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN CWARD2 SLI KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN PEBLE6 SLI KLAX\" readonly>";
					break;
				case "MIA": // SAN-MIA // Updated 07-29-2025
					result += "<!-- Updated 07-29-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-29-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP Q4 CLL ROKIT LSU J2 DEFUN FROGZ5 KMIA\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL LANCY J78 IRW J14 XESSS LDK ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP J86 FST J138 SAT MUSYL LCHLH KELPP MINOW MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/>HAVANA EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN BRDR7 IPL NOVOS MXL UT25 AXASA UT41 CUU UJ2 MAM UT22 VESKO UT11 OTOGU ALPUK UM346 CANOA SNDBR3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN BRDR7 IPL J2 GBN J50 CEW DRABK HEVVN PIE PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // SAN-ORD // Updated 07-29-2025
					result += "<!-- Updated 07-29-2025 -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-29-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 SLN J96 IRK BENKY6 KORD\" readonly>"; // CDR JV
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CADEZ HAKMN Q73 LAKRR Q88 PROMT EKR BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>"; // CDR F2
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 ABQ J6 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>"; // CDR F1
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN BRDR7 IPL J18 SLN J96 IRK BDF8 KORD\" readonly>";
					break;
				case "PHL": // SAN-PHL // Updated 07-08-2025
					result += "<!-- Updated 07-08-2025 MP -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-08-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 FTI TOTOE Q176 STL TTH ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 GCK J96 SLN J24 MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>"; // CDR MC
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>"; // CDR PX
					result += "<br/><br/>North/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL EED J236 TBC DVC PUB J64 HLC PWE LMN MZV JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR J2
					result += "<br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 ABQ J6 IRW FSM ARG PXV ROD J152 JST BOJID4 KPHL\" readonly>"; // CDR RD
					result += "<br/><br/>North via ONL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CADEZ HAKMN Q73 LAKRR Q88 PROMT EKR BFF J94 ONL FOD DBQ J128 OBK GIJ J146 CXR EWC JST BOJID4 KPHL\" readonly>"; // CDR BK
					result += "<br/>South via ATL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 SSO J4 EWM J66 FUZ UIM ELD IZAAC Q30 VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>"; // CDR VU
					result += "<br/>South via SJI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP J86 IAH J2 LCH J138 SJI Q56 CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>"; // CDR M2
					result += "<br/>South via CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP J86 IAH J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR CE
					result += "<br/><br/>BAE 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CADEZ HAKMN Q73 LAKRR Q88 PROMT EKR MBW RAP RWF J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>BAE 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CADEZ HAKMN Q73 LAKRR Q88 PROMT EKR MBW RAP J82 FSD J16 BAE J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP J86 IAH J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>GRB<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CADEZ HAKMN Q73 LAKRR Q88 PROMT EKR MBW RAP ABR GRB FNT DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>HITMN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 ABQ J6 IRW FSM MEMFS Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>IIU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J44 RSK DVV J60 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>JOT 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL EED J236 TBC DVC PUB J64 HLC PWE LMN MZV JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>LEV EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP MRF KOBLE DLF KINEY THX PSX HOODO BOWFN LEV SJI J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>LEV EAST 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP MRF KOBLE DLF KINEY THX PSX HOODO BOWFN LEV SJI Q56 CATLN FRDDO NOKIE TWINS BLAAN Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 GCK J96 SLN J24 MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 SSO J4 EWM J66 FUZ Q184 ARNNY FRDDO TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>MGM 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP J86 IAH J2 LCH J138 SJI Q56 CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>MGM 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 ELP J86 IAH J2 LCH J138 SJI Q56 CATLN FRDDO NOKIE TWINS BLAAN Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>OBK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CADEZ HAKMN Q73 LAKRR Q88 PROMT EKR BFF J94 ONL FOD DBQ J128 OBK GIJ J146 CXR EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>PXV<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>ROD<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 ABQ J6 IRW FSM ARG PXV ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>SPI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 SLN J24 MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>VHP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 TGOLD PXR J18 SLN J24 MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>VLKNN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 GBN J50 SSO J4 EWM J66 FUZ UIM ELD IZAAC Q30 VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN BRDR7 IPL J18 PXR J244 FTI LBL ICT BUM STL J110 VHP ROD EWC PSB BUNTS3 KPHL\" readonly>";
					break;
				case "PHX": // SAN-PHX // Updated 10-11-2026
					result += "<!-- Updated 10-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN ZZOOO4 HOGGZ HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/>Superbowl: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CNERY BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAN ZZOOO4 MTBAL CADEZ EED WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSAN IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:red\"> (Coord Req)</span>: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSAN IPL J2 HOGGZ HYDRR1 KPHX\" readonly>"; // SPRINGS EAST
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN BRDR7 IPL J18 MOHAK ARLIN4 KPHX\" readonly>";
					result += "<br/><input style=\"width:75%\" value=\"KSAN PEBLE6 SLI J78 TRM J169 BLH ARLIN4 KPHX\" readonly>";
					break;
			}
		break; // End of SAN

		case "SAT":
			switch(arvl) {
				case "CLT": // SAT-CLT // Updated 09-14-2026
					result += "<!-- Updated 09-14-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT SNIDR2 MOLLR Q56 CATLN BESTT JONZE8 KCLT\" readonly>"; // CDR 3X
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>"; // CDR 1X
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SLENA2 BRENI LAMMY TBD HRV Q56 CATLN BESTT JONZE8 KCLT\" readonly>"; // CDR 5X
					result += "<br/><br/>North/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ J25 TUL J78 PXV KI45O SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO JONZE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SLENA2 BRENI PSX SBIRD HRV Q56 SJI J2 CEW ALLMA PONZE BANKR8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSAT CHURN Q56 BLUMS IAH J29 VELCO J50 CEW SZW TAY SAV FLO RASLN1 KCLT\" readonly>";
					break;
				case "DFW": // SAT-DFW // Updated 06-29-2025
					result += "<!-- Updated 06-29-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT YODUH2 YODUH GUTZZ BOOVE7 KDFW\" readonly>"; // CDR 0N
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT ALISS7 ALISS JCT SJT GEEKY BOOVE7 KDFW\" readonly>"; // CDR 9S
					result += "<br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 BLUMS IAH BLTWY CRIED BEREE3 KDFW\" readonly>"; // CDR 3S
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT ALAMO5 GOBBY CWK YEAGR4 KDFW\" readonly>";
					break;
				case "LAX": // SAT-LAX // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT ALISS7 ALISS FST ELP J50 SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><b>If Jackal sua active:  ..  SSO J50 TFD J212 BXK J4 WLVRN ESTWD HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 PRTZY TXO J72 ABQ J78 DRK HIPPI GABBL HLYWD1 KLAX\" readonly>"; // CDR 1X
					result += "<br/><br/>MEX OBGIY WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAT TJANO2 TJANO OBGIY AGNID CUS SSO J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/>MEX OBGIY WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAT TJANO2 TJANO OBGIY AGNID IMEXA AXASA ASUTA AMMOR OLAAA2 KLAX\" readonly>";
					result += "<br/>NO EWM ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT ALISS7 ALISS JCT Q20 CNX ONM PXR BXK J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					break;
				case "MIA": // SAT-MIA // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT SNIDR2 MOLLR Q56 PEKON LLA LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 MOLLR Q56 SJI J2 DEFUN FROGZ5 KMIA\" readonly>"; // CDR 0L
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ Q184 MERDN DEFUN FROGZ5 KMIA\" readonly>"; // CDR 1L
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAT SLENA2 BRENI PEGLG ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT IAH J2 DEFUN SZW PIE RSW PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // SAT-ORD // Updated 06-17-2025
					result += "<!-- Updated 06-17-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ MLC SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 BLUMS IAH J101 LIT J180 FTZ TRTLL6 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ J25 MCI J26 IRK BENKY6 KORD\" readonly>"; // CDR 0N
					result += "<br/><b>For west dptr use: KSAT LEJON5 LEJON ABI...<\/b>";
					result += "<br/><br/>East Arrival<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 BLUMS IAH J101 LFK SUTTN J29 CARIN MEMFS Q34 HITMN HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR 0B
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT ALAMO5 JUMBO J131 LIT J180 FTZ BDF8 KORD\" readonly>";
					break;
				case "PHL": // SAT-PHL // Updated 07-26-2025
					result += "<!-- Updated 07-26-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT SNIDR2 BLUMS IAH J101 LFK SUTTN J29 CARIN MEMFS Q34 GVE PAATS4 KPHL\" readonly>"; // CDR 0B
					result += "<br/><b>North Dptr:<\/b> <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ J42 TXK Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 BLUMS IAH J101 LFK SUTTN J29 CARIN MEMFS Q29 CREEP BLISS J152 JST BOJID4 KPHL\" readonly>"; // CDR 0F
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 MOLLR Q56 CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>"; // CDR 0M
					// result += "<br/>TXK/MEM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ J42 TXK Q34 GVE PAATS4 KPHL\" readonly>"; // CDR 1B
					result += "<br/><br/>North via JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR FUZ TUL J87 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR 0E
					result += "<br/>South/ZTL Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 MOLLR Q56 SJI J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>"; // CDR 0C
					result += "<br/><br/>South via CRP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SLENA2 BRENI LAMMY TBD HRV Q56 CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>"; // CDR 5X
					result += "<br/>West Dptr<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT ALISS7 ALISS JCT SJT ABI TUL J87 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>"; // CDR 9E
					result += "<br/><br/><br/>CEW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 MOLLR Q56 SJI J2 CEW ALLMA TEEEM Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>HITMN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SLENA2 BRENI PSX J29 CARIN MEMFS Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT ALISS7 ALISS JCT SJT ABI TUL J87 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>MGM 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SLENA2 BRENI PSX SBIRD HRV Q56 CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>MGM 3<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SNIDR2 MOLLR Q56 CATLN FRDDO NOKIE TWINS BLAAN Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>VLKNN<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT SLENA2 BRENI PSX SBIRD HRV Q56 CATLN Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					break;
				case "PHX": // SAT-PHX // Updated 07-20-2025
					result += "<!-- Updated 07-20-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT ALISS7 ALISS FST ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 PRTZY CNX ZUN EAGUL6 KPHX\" readonly>"; // CDR 1X
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAT TJANO2 TJANO OBGIY AGNID CUS DRRVR PINNG1 KPHX\" readonly>"; // CDR 0W
					result += "<br/><br/>North via PNH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAT YODUH2 KLNGR MQP J23 BATIK J58 PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAT FST ELP J2 TUS SUNSS8 KPHX\" readonly>";
					break;
			}
		break; // End of SAT

		case "SAV":
			switch(arvl) {
				case "CLT": // SAV-CLT // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAV JROSS FLLGG STOCR7 KCLT\" readonly>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSAV SAV T209 BEANS PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSAV FLO RASLN1 KCLT\" readonly>";
					break;
				case "DFW": // SAV-DFW // Updated 12-08-2025
					result += "<!-- Updated 12-08-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 12-08-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSAV SMALZ WIGVO MGM MEI MHZ MLU YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAV SMALZ WIGVO DBN MCN VUZ J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSAV ALLMA GCV AEX PNUTS WHINY4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/>NE Arrival: <input style=\"width:75%\" value=\"KSAV DBN MCN LGC VUZ J14 LIT FINGR9 KDFW\" readonly>";
					result += "<br/>SE Arrival: <input style=\"width:75%\" value=\"KSAV AMG SZW DEFUN J2 SJI MCB AEX YEAGR4 KDFW\" readonly>"; // South
					break;
			}
		break; // End of SAV

		case "SBA":
			switch(arvl) {
				case "DFW": // SBA-DFW // Updated 08-23-2025
					result += "<!-- Updated 08-23-2025 P -->";
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KSBA MISHN5 NNAVY EED DRK J6 ABQ J72 TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBA MISHN5 SXC TRM BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBA MISHN5 NNAVY PGS J64 RSK CIM PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSBA KWANG6 HENER FIM PMD J6 ABQ J72 SPS UKW8 KDFW\" readonly>";
					break;
				case "PHX": // SBA-PHX // Updated 10-11-2026
					result += "<!-- Updated 10-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL330):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSBA MISHN5 SXC TRM BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBA MISHN5 BOILE BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBA MISHN5 NNAVY WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBA MISHN5 SXC CARDI IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBA MISHN5 SXC TRM BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KSBA KWANG6 GINNA PDZ J50 BLH ARLIN4 KPHX\" readonly>";
					break;
			}
		break; // End of SBA

		// TODO SBN

		case "SBP":
			switch(arvl) {
				case "DFW": // SBP-DFW // Updated 05-18-2025
					result += "<!-- Updated 05-18-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSBP DERBB MARIC PMD J65 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North via ABQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBP MQO DERBB MARIC PMD J6 DRK J78 ABQ J72 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>North via FTI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBP MQO DERBB MARIC PMD J6 EED J8 FTI J58 PNH MDANO VKTRY2 KDFW\" readonly>";
					break;
				case "PHX": // SBP-PHX // Updated 10-11-2026
					result += "<!-- Updated 10-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSBP DERBB MARIC PMD J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBP WYNNR4 RZS J126 LAX J78 SLI WESIN JLI AMMOR IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSBP DERBB MARIC PMD J65 BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of SBP

		case "SDF":
			switch(arvl) {
				case "BNA": // SDF-BNA // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSDF HIDEY1 HIDEY LULOU RYYMN2 KBNA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-13-2026
					break;
				case "CLT": // SDF-CLT // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL270):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSDF EEVAA1 SHIPR TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF LOKRD1 LOKRD CNTRY SKYWA FILPZ7 KCLT\" readonly>";
					break;
				case "DFW": // SDF-DFW // Updated 04-30-2026
					result += "<!-- Updated 04-30-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 04-30-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSDF GTGON1 TERGE FAM FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF GTGON1 TERGE PLESS J78 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF HIDEY1 RAMRD LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>SE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF HIDEY1 RAMRD BNA Q32 CRAMM SQS YUYUN WHINY4 KDFW\" readonly>";
					// ne arvl with hidey dptr... result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF HIDEY1 RAMRD BNA MEM J66 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSDF MYS BWG BNA MEM LIT FINGR9 KDFW\" readonly>";
					break;
				case "MIA": // SDF-MIA // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSDF LOKRD1 BILET NOTWO HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF LOKRD1 BILET VXV SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF HIDEY1 RAMRD BNA VUZ ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSDF LOKRD1 BILET VXV SPA CRE OGGRE AR17 BAHAA HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/>West/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSDF HIDEY1 RAMRD BNA MSL MEI J31 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					break;
			}
		break; // End of SDF

		case "SEA":
			switch(arvl) {
				case "CLT": // SEA-CLT // Updated 09-12-2026
					result += "<!-- Updated 09-12-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 HLN HEXOL Q156 ZZIPR DBQ RBS VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA ZADON Q144 LEWIT Q140 WISCN GRB VIO J34 DJB J85 HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA PDT J20 DNJ J82 DBS BOY DDY BFF LBF KP60C MCI FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>South/Avoid ZLC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 LKV J5 FMG J92 BLD J72 ABQ J6 IRW ARG J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>HLC<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA J54 PIH J20 OCS J154 AUTIM HLC SLN BUM J112 FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSEA MONTN2 SEA ZADON ZELAK ZIRAN MLP J136 BIL J16 FSD J45 BNA J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // SEA-DFW // Updated 08-28-2026
					result += "<!-- Updated 08-28-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 08-28-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA J54 BOI J15 JNC ALS PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY MODDA STEVS Q150 DDRTH FQF J20 HGO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 LKV BAM ELY BCE RSK J58 FTI TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North via BIL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA ZADON ZELAK ZIRAN MLP J136 BIL CZI BFF SNY GLD GCK MMB IRW IBAKE VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 MWH LKT J52 OCS J163 CHE PUB TBE PNH UKW8 KDFW\" readonly>";
					break;
				case "LAX": // SEA-LAX // Updated 02-21-2026
					result += "<!-- Updated 02-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSEA SUMMA JINMO Q7 JAGWA BURGL IRNMN2 KLAX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA J54 BOI BROPH Q73 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA HAROB6 HISKU Q5 STIKM OAK BURGL IRNMN2 KLAX\" readonly>";
					break;
				case "MIA": // SEA-MIA // Updated 10-30-2025
					result += "<!-- Updated 10-30-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-18-2025
					result += "<br/><br/>Q148: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 MWH FINUT Q148 KIRKE ICT J182 RZC ECIGE Q128 JILLS MGM ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>North/J136<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J70 MLP J136 BIL J151 STL J45 BNA J73 LGC HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>South/J20<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA J20 LAA MMB J98 IRW J20 EIC SWEUP HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/>South/Q154<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA Q154 HEATR SPS J58 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Coastal<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 LKV J5 FMG J92 BLD J72 CUTRO J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 MWH LKT J52 DBS J175 CYS GLD J182 ICT RZC MEM J41 MGM SZW PIE PALMZ2 KMIA\" readonly>";
					break;
				case "ORD": // SEA-ORD // Updated 10-29-2026
					result += "<!-- Updated 10-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 HLN HEXOL Q156 HSTIN ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 HLN J136 BIL J16 FSD FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA J54 BKE DBS BOY DDY ANW ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J12 EPH MLP Q142 KIXCO Q146 GEP J70 BAE LYNNI ERNNY8 KORD\" readonly>";
					result += "<br/>South via MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA J54 BKE PIH J20 FQF J80 MCI J26 IRK BENKY6 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KSEA MONTN2 SEA NORMY J90 MLS J204 DPR J16 MCW JVL1 KORD\" readonly>";
					break;
				case "PHL": // SEA-PHL // Updated 08-29-2026
					result += "<!-- Updated 08-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 08-29-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 MWH J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J70 MLP J36 GTF LEWIT Q140 EEGEE FNT DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 BKE DNJ J82 FSD J16 MCW J90 OBK J584 CRL J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/><b>PAATS Arr: .. MCW DBQ JOT KI60O KI54Q HVQ J24 MOL GVE PAATS4 KPHL<\/b>";
					result += "<br/><br/>North via FAR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA ZADON ZIRAN Q144 LEWIT Q140 PEPLA Q917 WOZEE Q818 CFB SPUDS7 KPHL\" readonly>";
					result += "<br/>South via MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 BKE J163 PIH J20 FQF J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/><b>ZOB Avoid: .. J80 MCI J24 STL J8 IIU Q108 SITTR Q34 GVE PAATS4 KPHL<\/b>";
					result += "<br/><br/>BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA MONTN2 SEA NORMY J90 MWH J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>IIU<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 BKE J54 BOI J15 JNC HBU J28 GCK ICT SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KSEA MONTN2 SEA NORMY J90 MWH J34 DJB PSB BUNTS3 KPHL\" readonly>";
					break;
				case "PHX": // SEA-PHX // Updated 10-29-2026
					result += "<!-- Updated 10-29-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 10-29-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSEA SUMMA2 SUMMA LTJ IMB Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SEA NORMY MODDA STEVS ZAXUL Q150 LEZLE DNJ DERSO Q73 WINEN Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSEA SUMMA2 SEA J5 FMG J92 PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					break;
			}
		break; // End of SEA

		case "SFO":
			switch(arvl) {
				case "CLT": // SFO-CLT // Updated 09-14-2025
					result += "<!-- Updated 09-14-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 03-16-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KSFO TRUKN2 SYRAH Q130 REANA MLF J28 ICT SGF BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><b>Night (10PM to 7AM Local) use NIITE dptr: KSFO NIITE4 SYRAH.. <\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 MOGEE Q122 LCU J94 BFF WYYTE OVR J151 STL J8 IIU Q50 CUBIM WILUM PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q130 PNH ADM J52 SQS HRISN Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North via RAP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 UFFDA RWF J34 ODI J30 JOT VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South via ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE Q4 ELP J50 ABI J4 FUZ J42 TXK J52 SQS HRISN Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSFO SFO4 SFO LIN J84 MVA J198 ILC J58 MLF J28 ICT SGF J98 FAM VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // SFO-DFW // Updated 12-13-2025
					result += "<!-- Updated 12-13-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-29-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KSFO TRUKN2 SYRAH Q128 JSICA Q130 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b>After 2200L use NIITE4 dptr: KSFO NIITE4 SYRAH...<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 MOGEE Q124 WAATS MTU J240 HBU PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE Q4 SPTFR TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSFO SFO4 SFO LIN J84 MVA J198 ILC J58 PNH UKW5 KDFW\" readonly>";
					result += "<br/><input style=\"width:75%\"; value=\"KSFO BSR MQO FLW PMD J65 BLH J50 SSO J4 INK ACT YEAGR4 KDFW\" readonly>";
					break; 
				case "JFK": // SFO-JFK // Updated 08-28-2025
					result += "<!-- Updated 08-28-2025 P -->"
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI BAM J94 OCS KATES DBQ KG75M DAFLU J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 MOGEE Q122 VIGGR DBQ J100 OBK J584 CRL J554 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 PUB LAA J102 SLN J24 MCI J80 VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/><br/>North via GEP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 PROXI BOY J32 DPR ABR GEP DLL HASTE DAFLU JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>South via GCK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 ZAROS GCK J110 BUM ENL IIU Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>South/ZKC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA Q130 PNH IRW ARG J46 BNA SWAPP Q34 SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 UFFDA RWF J34 BAE SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>BAE-2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 JASTI FSD J16 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>JOT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 TIPRE Q126 BRAFF HCT LNK J146 GIJ J554 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>ICT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH JSICA MLF J28 ICT J134 STL VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>PUB<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 FLOOD PUB J64 HLC PWE LMN MZV JOT ELX SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>SPI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 TIPRE Q126 BRAFF AKO PWE UIN SPI KOLTS WWODD RINTE KLYNE Q29 WWSHR JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KSFO LIN J84 EKR AKO PWE UIN SPI VHP ROD DJB JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					break;
				case "LAX": // SFO-LAX // Updated 05-06-2026
					result += "<!-- Updated 05-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSFO SSTIK5 SUSEY EBAYE BURGL IRNMN2 KLAX\" readonly>";
					result += "<br/><br/>After 2200L: <input style=\"width:75%\"; value=\"KSFO NIITE4 SYRAH BURGL IRNMN2 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSFO OFFSH2 RZS SADDE8 KLAX\" readonly>";
					break;
				case "MIA": // SFO-MIA // Updated 01-23-2026
					result += "<!-- Updated 01-23-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 04-18-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA Q130 HASSL RSK J58 FTI TCC FUZ J58 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JILLS MGMRY ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE Q4 ELP J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><b style=\"color:orange\";>10PM to 7AM local departures north/east file: KSFO NIITE4 SYRAH...<\/b>";
					result += "<br/><br/>Non OW/North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q130 ROCCY KD42S KA33Y BYP MCB J50 CEW DEFUN FROGZ5 KMIA\" readonly>";
					result += "<br/>Non OW/South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE BLH J169 TFD J50 ELP Q4 CLL ROKIT LSU J2 DEFUN FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Full OW via SAT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE Q2 EWM FST J138 SAT MUSYL KELPP ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/>Full OW via CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE Q2 EWM FST KH87A CRP PEGLG ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // SFO-ORD // Updated 05-15-2026
					result += "<!-- Updated 05-15-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI BAM J94 LCU Q122 KATES FOD MYRRS FYTTE7 KORD\" readonly>";
					// result += "<br/><br/>Night: <input style=\"width:75%\" value=\"KSFO NIITE4 MOGEE Q122 KATES FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 JASTI FSD ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 EDLES HGO J24 SLN J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>North via DPR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI BAM J32 DPR UFFDA Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South via GCK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 GCK J110 BUM WELTS TRTLL6 KORD\" readonly>";
					result += "<br/>South via PNH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q130 PNH J78 TUL J98 SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/>South via ABQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN PMD J6 DRK J78 TUL EOS WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/>ORD JVL BDF<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI MLD J32 CZI J82 FSD J114 GEP DLL MSN JVL CHMPN FYTTE7 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSFO SHOR7 SAC J32 BAM J94 DBQ JVL JVL7 KORD\" readonly>";
					/*
					result += "<br/>F1 (Coord Req): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI MLD J32 CZI J82 FSD ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>LS (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J80 HLC SLN J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/>V2: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO SFO4 SFO SAC J32 CZI J82 FSD J114 GEP TVC WYNDE3 KORD\" readonly>";
					*/
					break;
				case "PHL": // SFO-PHL // Updated 09-07-2025
					result += "<!-- Updated 09-07-2025 MP -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-07-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 TABLL SAKES J80 FQF ZIRKL Q136 DIYAP PIA BVT ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/><b style=\"width:orange\">Dptrs after 2100L use NIITE SID instead of TRUKN<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 MOGEE Q122 VIGGR DBQ GIJ DJB J60 PSB BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 GCK ICT SGF J98 FAM J78 PXV HELUB ZIEBR Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/><br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE Q2 EWM J66 FUZ ELD IZAAC Q30 VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/>JOT 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 TIPRE Q126 BRAFF AKO HCT J60 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>JOT 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 PUB J64 HLC PWE LMN MZV JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>VUZ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 GCK PER TUL LIT J14 YAALL VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					/* result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 09-07-2025
					result += "<br/>B1 (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI MLD J32 CZI J82 RAP RWF J34 BAE GIJ J146 CXR EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>B2 (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI MLD J32 CZI J82 FSD J16 BAE GIJ J146 CXR EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>BY: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH JSICA MLF J28 PUB LAA J102 SLN J24 MCI J80 VHP ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>GB: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 ORRCA Q120 GALLI MLD J32 CZI J82 RAP ABR GRB FNT DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>J1 (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 TIPRE Q126 BRAFF AKO HCT J60 JOT ZIINE Q186 WOOST J34 DJB EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>J2: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH JSICA MLF J28 PUB J64 HLC PWE LMN MZV JOT J30 TRAKK J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>JA (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 TIPRE Q126 BRAFF FSD AKO HCT J60 JOT J30 TRAKK J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>JB: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH JSICA MLF J28 PUB J64 HLC PWE LMN MZV JOT J146 CXR EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>LU (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 GCK ICT SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>NA (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 GCK PER RZC Q36 SWAPP Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>PC (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 GCK ICT SGF J98 FAM J78 IIU Q108 SITTR Q34 GVE PAATS4 KPHL\" readonly>";
					result += "<br/>RW (Ok to File): <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 GCK PER RZC ARG PXV ROD J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/>VU: <input class=\"cdr_input\" style=\"width:75%\" value=\"KSFO TRUKN2 SYRAH Q128 JSICA MLF J28 GCK PER TUL LIT J14 YAALL VLKNN THRSR TWOUP Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					*/
	 				break;
				case "PHX": // SFO-PHX // Updated 02-20-2026
					result += "<!-- Updated 02-20-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 NTELL Q158 MYCAL BLD PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>PHX BUNTR: <input style=\"width:75%\" value=\"KSFO SSTIK5 NTELL BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSFO SSTIK5 KAYEX LOSHN BOILE BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSFO SNS J6 PMD J65 BLH KPHX\" readonly>";
					break;
			}
		break; // End of SFO

// SGF skipped
// SHV skipped

		case "SJC":
			switch(arvl) {
				case "DFW": // SJC-DFW // Updated 09-06-2026
					result += "<!-- Updated 09-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSJC SPTNS1 TECKY NTELL OAL Q136 KATTS Q164 ROCCY Q130 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\">SID requires exactly 5000 ft at SPTNS, specifying fl before NTELL will red brick<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSJC LOUPE1 SYRAH Q128 ZAROS MMB HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSJC SPTNS1 VLREE AVE J6 PMD J65 DECAS BLH J169 TFD J50 SSO J4 INK GEEKY SOCKK4 KDFW\" readonly>";
					result += "<br/><br/>NE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSJC LOUPE1 SYRAH Q128 ZAROS GCK ICT TUL HITUG BRDJE5 KDFW\" readonly>";
					result += "<br/><br/>DFW BGTOE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSJC SPTNS1 VLREE AVE J6 PMD BLH J169 TFD J50 ELP FST JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSJC LOUPE1 SYRAH Q128 JSICA MLF J28 ICT TUL HITUG BRDJE5 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSJC SJC3 AVE J6 DRK J78 ABQ J72 TXO UKW8 KDFW\" readonly>";
					break;
				case "LAX": // SJC-LAX // Updated 09-06-2026
					result += "<!-- Updated 09-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSJC SPTNS1 VLREE EBAYE BURGL IRNMN2 KLAX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "PHX": // SJC-PHX // Updated 09-06-2026
					result += "<!-- Updated 09-06-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSJC SPTNS1 JFREE LOSHN BOILE BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSJC SPTNS1 TECKY NTELL Q158 JEDNA BLD PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/>South/PHX NO J92<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSJC SPTNS1 VLREE J1 AVE J6 PMD J65 BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSJC SJC3 AVE J6 PMD J65 BLH ARLIN4 KPHX\" readonly>";
					break;
			}
		break; // End of SJC

		case "SLC":
			switch(arvl) {
				case "CLT": // SLC-CLT // Updated 07-20-2025
					result += "<!-- Updated 07-20-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-16-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSLC RUGGD3 EKR J116 FQF J80 HLC SLN BUM J112 FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 OCS J94 BFF OVR J151 IRK SPI TILMN FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA BONGO Q154 NOSEW IRW ARG J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 HOLTR BOY J32 ABR J70 BAE J89 BVT VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South via TXK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA JNC J15 ABQ J72 SPS TXK J52 SQS HRISN Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSLC EKR J116 FQF J80 HLC SLN BUM J112 FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					break;
				case "DFW": // SLC-DFW // Updated 06-29-2025
					result += "<!-- Updated 06-29-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 04-09-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSLC ZIONZ1 KIMMR HBU PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA RSK J15 ABQ J72 TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 EKR J116 FQF J20 LAA TOTOE MMB J98 IRW IBAKE VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>SW Arr<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA RSK J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>NE Arr<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 EKR J116 FQF J80 GLD J182 ICT TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSLC FFU9 HVE DVC CIM PNH UKW8 KDFW\" readonly>";
					result += "<br/><span style=\"color:red\">FFU9 authorized for Rwy16LR Only</span>";
					break;
				case "ORD": // SLC-ORD // Updated 06-08-2026
					result += "<!-- Updated 06-08-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSLC RUGGD3 OCS J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 HOLTR BOY J32 DPR RWF HSTIN ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA DBL BRK HGO J24 SLN J96 IRK SHAIN2 KORD\" readonly>";
					result += "<br/><br/>North/ZDV Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 HOLTR DNW KU03U DPR RWF HSTIN ZZIPR FYTTE7 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSLC OCS J202 DDY J158 RAP J82 FSD J16 MCW JVL1 KORD\" readonly>";
					break;
				case "PHX": // SLC-PHX // Updated 01-18-2025
					result += "<!-- Updated 01-18-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSLC ZIONZ1 BCE CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA JNC RSK J161 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSLC DEZRT2 ASTNN OAL J92 WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSLC BCE J11 DRK COYOT5 KPHX\" readonly>";
					break;
				case "MIA": // SLC-MIA // Updated 01-02-2026
					result += "<!-- Updated 01-02-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 01-02-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA BONGO Q154 NOSEW SPS J58 HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>North/Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 EKR J116 FQF J80 HLC SLN SGF Q116 MEMFS MGM ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA RSK J15 CNX CME ABI J50 ACT LCH LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>South via JCT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSLC RUGGD3 KIERA RSK J15 JCT J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSLC MTU JNC ALS PNH SPS GGG MCB J50 CEW J2 DEFUN DRABK HEVVN PIE PALMZ2 KMIA\" readonly>";
					break;
			}
		break; // End of SLC

		case "SMF":
			switch(arvl) {
				case "CLT": // SMF-CLT // Updated 02-21-2026
					result += "<!-- Updated 02-21-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-21-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSMF RVRCT4 RALEY MLF J28 ICT SGF BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF RVRCT4 MACUS Q124 BVL J56 RIDJE GLL HCT KP63C IRK SPI J80 VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF FTHIL3 FRA PINNI J5 LANDO J65 BLH J169 TFD J50 SSO J4 FUZ ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSMF MLF J28 ICT SGF BNA J46 VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // SMF-DFW // Updated 07-27-2025
					result += "<!-- Updated 07-27-2025 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-27-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSMF RVRCT4 RALEY KITTN Q164 ROCCY Q130 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF RVRCT4 MACUS Q124 BVL J154 TCH BONGO Q154 NOSEW MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF FTHIL3 FRA EHF J65 DECAS BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSMF MVA ILC J58 FTI J76 SPS UKW UKW8 KDFW\" readonly>";
					break;
				case "LAX": // SMF-LAX // Updated 02-21-2026
					result += "<!-- Updated 02-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSMF FTHIL3 FRA REBRG IRNMN2 KLAX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "ORD": // SMF-ORD // Updated 03-11-2026
					result += "<!-- Updated 03-11-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 07-27-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSMF RVRCT4 MACUS Q122 KATES FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF RVRCT4 MACUS BAM J32 DPR J34 RWF HSTIN Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF RVRCT4 RALEY MVA J198 ILC J80 MLF J28 PUB LAA J102 SLN J96 IRK BENKY6 KORD\" readonly>";
					break;
				case "PHX": // SMF-PHX // Updated 10-11-2026
					result += "<!-- Updated 10-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSMF RVRCT4 SHUFL Q13 WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSMF SCTWN4 RALEY ILC WINEN Q35 CORKR TENTS BRUSR1 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF FTHIL3 FRA EHF J65 BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSMF FTHIL3 FRA EHF J65 BLH HYDRR1 KPHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
			}
		break; // End of SMF

		case "SNA":
			switch(arvl) {
				case "CLT": // SNA-CLT // Updated 02-27-2026
					result += "<!-- Updated 02-27-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-27-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY J96 DRK J6 IRW FSM ARG J46 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><b>Fkeys tries to cut thru ZKC- Use IRW to stay south of ZKC<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE J146 DVC J197 HGO J24 HYS BUM J112 FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J169 TFD J50 SSO J4 FUZ UIM ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North via MCI<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE J146 DVC J197 HGO HLC J80 MCI J24 STL PXV SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J169 TFD J50 ELP J2 JCT J86 IAH LCH J138 SJI CEW ALLMA ISUZO CHECR STOCR7 KCLT\" readonly>";
					result += "<br/><br/>CLT NO FILPZ<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J169 TFD J50 SSO EWM J66 ABI J4 FUZ UIM ELD IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/>CLT NO JONZE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY DRK J6 IRW FSM MEMFS Q34 HITMN TAZZA FILPZ7 KCLT\" readonly>";
					break;
				case "DFW": // SNA-DFW // Updated 09-06-2025
					result += "<!-- Updated 09-06-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY J78 ABQ J72 TXO TURKI VKTRY2 KDFW\" readonly>"; // CDR UK
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 TCATE IPL J2 GBN J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>"; // CDR SE
					// result += "<br/>Weekend/Holiday: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH WLVRN KA24Q JETOS TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North via ALS<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY J78 DRK RSK J110 ALS TBE EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South via JCT<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 TCATE IPL J2 GBN J50 ELP FST JCT GUTZZ BOOVE7 KDFW\" readonly>"; // CDR JU
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSNA MUSEL8 TRM BLH EWM J4 INK SPS UKW8 KDFW\" readonly>";
					break;
				case "JFK": // SNA-JFK // Updated 07-01-2026
					result += "<!-- Updated 07-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 07-01-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"KSNA PIGGN3 AVRRY PKE J96 CIM GCK J18 MZV J87 JOT J146 GIJ J554 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE BAWER Q114 LEONG IOW J146 GIJ J554 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/><b>Use NOPROCALT if red brick; PUCKY1 requires exactly FL230 at JENNO<\/b>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY J96 DRK J6 IRW FSM ARG HITMN Q34 SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE BAWER LARVE EKR BFF J94 ONL J148 MCW J16 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J169 TFD J50 SSO J4 EWM J66 FUZ UIM ELD IZAAC Q30 VLKNN THRSR HRTWL Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>BAE 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW RAP RWF J34 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>BAE 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW RAP J82 FSD J16 BAE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>CEW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA CNERY BLH J169 TFD J50 ELP J86 IAH J2 CEW ALLMA TEEEM Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>GRB<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW RAP ABR GRB HOCKE Q935 HANKK Q140 MEMMS PUCKY1 KJFK\" readonly>";
					result += "<br/>HITMN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY DRK J6 IRW FSM MEMFS Q34 SITTR Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>IIU<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY DRK J96 GUP FTI EZEEE MMB PER SGF J98 FAM J78 IIU Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>JOT 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY EED J236 TBC RSK DVV J60 JOT LOGGR SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>JOT 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA DVC PUB J64 HLC PWE LMN MZV JOT LOGGR SVM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>MCI<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY DRK J96 CIM SLN J24 MCI J80 VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>MGM 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA CNERY BLH J169 TFD J50 SSO J4 EWM J66 ABI J4 FUZ Q184 ARNNY FRDDO HRTWL Q64 TYI ORF SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>MGM 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA CNERY BLH J169 TFD J50 ELP J86 IAH J2 LCH J138 SJI Q56 CATLN Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>MGM 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA CNERY BLH J169 TFD J50 ELP J86 IAH J2 LCH J138 SJI Q56 CATLN FRDDO NOKIE TWINS PANDY Q109 DFENC SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/>OBK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR BFF J94 ONL FOD DBQ J82 OBK J547 PMM J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>PXV<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY DRK J96 GUP FTI EZEEE MMB PER SGF J98 FAM J78 PXV ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>ROD<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY DRK J6 IRW FSM ARG PXV ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>SPI<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY DRK J96 CIM SLN J24 MCI J80 VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>VHP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA AVRRY LANCY DRK J96 CIM SLN J24 MCI J80 VHP ROD KLYNE Q29 JHW Q476 WLKES PUCKY1 KJFK\" readonly>";
					result += "<br/>VLKNN<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA CNERY BLH J169 TFD J50 SSO J4 EWM J66 ABI J4 FUZ UIM ELD IZAAC Q30 VLKNN THRSR HRTWL Q64 SAWED Q108 SIE CAMRN5 KJFK\" readonly>";
					result += "<br/><br/>CAN NOTAP EAST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW MOTLY KINGZ NOTAP TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN NOTAP EAST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW MOTLY KINGZ NOTAP KAPUX TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN NOTAP EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW MOTLY KINGZ NOTAP RADEN BUGSY PONCT PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW RAP LORAH DAYYY RUBKI SIKBO AHPAH HANKK Q140 MEMMS PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW RAP LORAH DAYYY RUBKI SIKBO TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW RAP LORAH DAYYY RUBKI KENLU TULEG PRNCE YODAA PUCKY1 KJFK\" readonly>";
					result += "<br/>CAN RUBKI EAST 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA BEALE BAWER LARVE EKR MBW RAP LORAH DAYYY RUBKI SIKBO OLABA SSENA BUGSY PONCT PUCKY1 KJFK\" readonly>";
					break;
				case "MIA": // SNA-MIA // Updated 02-27-2026
					result += "<!-- Updated 02-27-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-27-2026
					result += "<br/><br/>NRP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J65 KOFFA J169 TFD J50 ELP J2 JCT J86 LEV Y290 DOWRY FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J65 KOFFA J169 TFD J50 ELP Q4 CLL ROKIT LSU J2 DEFUN FROGZ5 KMIA\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY J96 DRK J6 IRW J14 LIT JMUCK LDK MGM ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>Full OW via SAT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J169 TFD J50 ELP J86 FST J138 SAT MUSYL KELPP ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					result += "<br/>Full OW via CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH J169 TFD J50 ELP J86 FST KH87A CRP PEGLG ALGAE MINOW M580 MARCI FROGZ5 KMIA\" readonly>";
					break;
				case "ORD": // SNA-ORD // Updated 08-04-2025
					result += "<!-- Updated 08-04-2025 -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY J78 DRK J96 IRK SHAIN2 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE BAWER LARVE EKR BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>"; // CDR F2
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY J78 TUL J98 SGF WELTS TRTLL6 KORD\" readonly>"; // CDR F1
					result += "<br/><br/>North via DPR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE NORRA J107 DPR ALLOT UFFDA Q156 ZZIPR FYTTE7 KORD\" readonly>";
					// result += "<br/><br/>ORD BDF 1: <input style=\"width:75%\" value=\"KSNA PIGGN3 AVRRY LANCY J78 DRK J6 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>";
					// result += "<br/>ORD BDF 2: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE BAWER LARVE EKR BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSNA MUSEL8 TRM LANCY J78 DRK J96 IRK BDF8 KORD\" readonly>";
					break;
				case "PHX": // SNA-PHX // Updated 10-11-2026
					result += "<!-- Updated 10-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA FINZZ3 BEALE WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA TCATE IPL J2 HOGGZ HYDRR1 KPHX\" readonly>"; // CDR SE
					result += "<br/><br/>MOJAVE EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA CNERY BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSNA PIGGN3 CNERY BLH HYDRR1 KPHX\" readonly>";
					result += "<br/>SPRINGS EAST<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSNA TCATE IPL J2 HOGGZ HYDRR1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSNA MUSEL8 SLI PDZ HEC COYOT5 KPHX\" readonly>";
					break;
			}
		break; // End of SNA

		case "SPS":
			switch(arvl) {
				case "DFW": // SPS-DFW // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL130):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSPS VKTRY VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSPS V355 UKW UKW8 KDFW\" readonly>";
					break;
			}
		break; // End of SPS

		case "SRQ":
			switch(arvl) {
				case "CLT": // SRQ-CLT // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSRQ TIDES1 CAMJO TWINS PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><b>BULLDOG MOA: .. <input style=\"width:24em\" value=\"CAMJO Q99 TEEEM Q75 SHRIL PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 CAMJO Q99 TEEEM CHECR STOCR7 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE BRUTS Q118 JOHNN BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSRQ LAL ORL AR6 HIBAC BAHAA Y289 OGGRE OKNEE MLLET6 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSRQ SRQ6 LAL CRG SAV FLO RASLN1 KCLT\" readonly>";
					break;
				case "DFW": // SRQ-DFW // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSRQ TIDES1 FROOT ROZZI Y280 REDFN Q105 HRV J58 AEX PNUTS WHINY4 KDFW\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE PATOY Q116 JAWJA CABLO DEFUN J2 CEW J50 MCB AEX PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE PATOY Q116 VLKNN YAALL J14 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>South via IAH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 FROOT ROZZI Y280 REDFN BOWFN VUH IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 CIGAR M215 MINOW ALGAE KELPP MUSYL L207 VUH IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE PATOY Q116 JAWJA CABLO DEFUN J2 SJI Q56 PEKON J86 IAH YEAGR4 KDFW\" readonly>";
					break;
				case "LGA": // SRQ-LGA // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSRQ TIDES1 CAMJO Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>";
					// TODO East
					result += "<br/><br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE BRUTS Q118 THRSR VXV KONGO Q71 PSB MIP4 KLGA\" readonly>";
					break;
				case "ORD": // SRQ-ORD // Updated 02-13-2026
					result += "<!-- Updated 02-13-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE BRUTS Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 CAMJO Q99 TEEEM Q75 FISHO Q93 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE PATOY Q116 VLKNN GETME J151 FAM FTZ SHAIN2 KORD\" readonly>";
					result += "<br/><br/>East via HVQ<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 CAMJO Q99 TEEEM Q75 ILBEE BZM HVQ APE FWA WATSN4 KORD\" readonly>";
					result += "<br/>West/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 FROOT ROZZI Y280 REDFN Q105 HRV MCB J35 RUSLR FTZ TRTLL6 KORD\" readonly>";
					break;
				case "PHL": // SRQ-PHL // Updated 07-20-2025
					result += "<!-- Updated 07-20-2025 P -->"
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSRQ TIDES1 CAMJO Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					// TODO East
					result += "<br/><br/>West/ZDC Avoid<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSRQ TIDES1 MOMIE BRUTS Q118 THRSR SMTTH Q67 HNN AIR JST BOJID4 KPHL\" readonly>";
					break;

/* TODO - FOS ROUTES:
KPHL STOEN Q75 SLOJO Q103 PUPYY KYYUU LUBBR4 KSRQ

KPHL STOEN REEFI EMI J48 MOL FLASK GOWBE BURGG KYYUU LUBBR4 KSRQ
KPHL STOEN REEFI EMI J48 MOL FLASK COREX SPA KYYUU LUBBR4 KSRQ
KPHL STOEN REEFI EMI J48 CSN FANPO Q40 ALEAN VXV THRSR HONID BANGZ2 KSRQ
KPHL STOEN Q75 SLOJO Q103 PUPYY KYYUU LUBBR4 KSRQ

KPHL MXE PENSY J110 AIR HVQ J85 SPA IRQ KYYUU LUBBR4 KSRQ
KPHL MXE PENSY J110 AIR HVQ J85 SPA KYYUU LUBBR4 KSRQ
KPHL MXE PENSY J110 AIR HVQ SPAYD VXV THRSR HONID BANGZ2 KSRQ
KPHL MXE PENSY J110 FLIRT J6 HVQ SPAYD VXV THRSR HONID BANGZ2 KSRQ
KPHL MXE PENSY J110 FLIRT J6 HVQ J85 SPA KYYUU LUBBR4 KSRQ

KPHL PTW SARAA RAV J64 BURNI QUARM AIR HVQ J85 SPA IRQ KYYUU LUBBR4 KSRQ
KPHL PTW SARAA RAV J64 BURNI QUARM AIR HVQ SPAYD VXV THRSR HONID BANGZ2 KSRQ
KPHL PTW SARAA RAV PSB J60 DJB ROD J43 VXV THRSR HONID BANGZ2 KSRQ

KPHL DQO BELAY MORTY LITME HIRCK JDUBB RRSIN GSO Q75 SLOJO Q103 PUPYY KYYUU LUBBR4 KSRQ
KPHL OOD TEBEE HAYDO TRPOD Q409 PUPYY KYYUU LUBBR4 KSRQ
*/
					break; 
			}
		break; // End of SRQ

		case "STL":
			switch(arvl) {
				case "CLT": // STL-CLT // Updated 12-24-2026
					result += "<!-- Updated 12-24-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 12-24-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSTL TEDDD5 HILTS PXV OLSIE SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/><b>If Z_FRA error, use .. PXV KI45O SKYWA ..<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL JHART7 DOBLR CAROL J134 GBEES FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL DRUSE5 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>SW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL CHUUC6 MYERZ MEMFS Q116 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSTL PLESS5 BNA VXV LIINN1 KCLT\" readonly>";
					break;
				case "DCA": // STL-DCA // Updated 09-27-2026
					result += "<!-- Updated 09-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSTL TEDDD5 IIU Q108 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL JHART7 CREEP APE J30 BUCKO FRDMM7 KDCA\" readonly>";
					// result += "<br/>NRP: <input style=\"width:75%\"; value=\"KSTL JHART7 DOBLR CAROL J134 FLM J24 HVQ TRUPS6 KDCA\" readonly>";
					// NRP route above but ZDC is requiring pref routes only
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL DRUSE5 BNA SWAPP Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/><br/>North via CLE<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\"; value=\"KSTL NATCA5 SPI RBS GIJ J146 WOOST J34 BUCKO FRDMM7 KDCA\" readonly>";
					result += "<br/>South via ATL<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSTL CHUUC6 ARG MEMFS Q116 VLKNN THRSR KBLER KELLN Q56 KIWII WAVES CAPSS4 KDCA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KSTL GATWY1 JIGSY Q176 GBEES FLM J24 HVQ BUCKO NUMMY3 KDCA\" readonly>";
					break;
				case "DFW": // STL-DFW // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL JAHNY6 MAP FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL BERYY5 LIT YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL BRAKK5 HLV BUM ICT HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KSTL LINDY8 VIH RZC FSM FINGR9 KDFW\" readonly>";
					break;
				case "LAX": // STL-LAX // Updated 02-27-2026
					result += "<!-- Updated 02-27-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 02-27-2026
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KSTL BGOOD5 BGOOD BUM J110 ALS NAVJO Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/><b>SUA Active: .. Q90 JASSE Q168 FNNDA HLYWD1 KLAX<\/b>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL BRAKK5 HLV MCI J80 HLC SKWYR Q90 DNERO ANJLL4 KLAX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL JAHNY6 MAP RZC KF33E IRW J6 DRK J231 HIPPI GABBL HLYWD1 KLAX\" readonly>";
					result += "<br/><br/>North via LNK<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL WHRLI7 MCM LNK J60 DBL CHESZ Q88 HAKMN ANJLL4 KLAX\" readonly>";
					result += "<br/>South via ELP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL BERYY6 LITTR TXK J42 FUZ J4 WLVRN ESTWD HLYWD1 KLAX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL LINDY8 VIH BUM J110 RSK J64 PGS BASET5 KLAX\" readonly>";
					break;
				case "LGA": // STL-LGA // Updated 09-06-2025
					result += "<!-- Updated 09-06-2025 P -->"
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSTL GATWY1 ROD KLYNE Q29 WWSHR TEESY J146 ETG MIP4 KLGA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL NATCA5 SPI JOT J146 ETG MIP4 KLGA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL TEDDD5 IIU Q108 SITTR Q34 GVE PROUD2 KLGA\" readonly>";
					break; 
				case "MIA": // STL-MIA // Updated 02-27-2026
					result += "<!-- Updated 02-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL DRUSE5 BNA ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSTL TEDDD5 IIU DOOGE Q93 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSTL CHUUC6 MYERZ MEM LDK ACORI FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>West/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL CHUUC6 ARG SQS J35 MCB HRV Q105 BLVNS Y290 DOWRY FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/>CAPE LAUNCH: <input style=\"width:75%\" value=\"KSTL DRUSE5 BNA VLKNN MGMRY ACORI FROGZ5 KMIA\" readonly>";
					// result += "<br/>MIDWEST TO FL: <input style=\"width:75%\" value=\"KSTL DRUSE5 BNA THRSR HESPI Q89 PRMUS DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL PLESS5 BNA LGC AMG CRG OMN ANNEY4 KMIA\" readonly>";
					break;
				case "ORD": // STL-ORD // Updated 02-27-2026
					result += "<!-- Updated 02-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL270):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL KSHEE5 LEBOY CASHN SHAIN2 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL GATWY1 JIGSY AXC BDF BDF8 KORD\" readonly>";
					break;
				case "PHL": // STL-PHL // Updated 09-23-2026
					result += "<!-- Updated 09-23-2026 P -->"
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSTL JHART7 RINTE TRAKK J152 JST BOJID4 KPHL\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL NATCA5 SPI BVT FWA J64 EWC JST BOJID4 KPHL\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL TEDDD5 IIU Q108 ASBUR Q34 GVE PAATS4 KPHL\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break; 
				case "PHX": // STL-PHX // Updated 12-26-2025
					result += "<!-- Updated 12-26-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL BRAKK5 HLV BUM Q176 CIM ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL BRAKK5 HLV MCI J24 SLN J96 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL JAHNY6 MAP RZC KF33E IRW J6 ABQ J78 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/><br/>North via LNK<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSTL EEMOS5 NEENS IOW J146 GLD PUB ALS J102 GUP EAGUL6 KPHX\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTL BERYY6 LIT TXK J42 FUZ J66 EWM PINNG PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTL OZARK8 HLV MCI J24 SLN J96 GUP BUNTR3 KPHX\" readonly>";
					break;
			}
		break; // End of STL

		case "STS":
			switch(arvl) {
				case "DFW": // STS-DFW // Updated 05-30-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSTS CHRRO1 RALEY JSICA ILC BCE RSK J58 FTI MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North: <input style=\"width:75%\"; value=\"KSTS CHRRO1 RALEY JSICA MLF J28 PUB J17 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><b style=\"color:orange\">To Avoid ZAB: ...MLF J28 PUB LAA TOTOE MMB IRW IBAKE VKTRY2 KDFW<\/b>";
					result += "<br/>South: <input style=\"width:75%\"; value=\"KSTS RREHD1 HADLY KAYEX LOSHN BOILE BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>CDRS</b>";
					break;
				case "PHX": // STS-PHX // Updated 10-11-2026
					result += "<!-- Updated 10-11-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSTS RREHD1 HADLY KAYEX LOSHN BOILE BLH HYDRR1 KPHX\" readonly>";
					result += "<br/><br/>North: <input style=\"width:75%\" value=\"KSTS RREHD1 NTELL Q158 MYCAL BLD PRFUM WOTRO BRUSR1 KPHX\" readonly>";
					result += "<br/><br/>PHX NO J92<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSTS RREHD1 HADLY KAYEX LOSHN LANDO J65 BLH HYDRR1 PHX\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				}
		break; // End of STS

// SWF skipped

		case "SYR":
			switch(arvl) {
				case "CLT": // SYR-CLT // Updated 11-24-2025
					result += "<!-- Updated 11-24-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSYR PTAKI STUBN PSB Q71 GEFFS HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR SYR PTAKI STUBN PSB J61 EMI J48 CSN GVE AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSYR SYR V84 BEEPS JHW FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSYR SYR J59 PSB HVQ GZG BTSEY1 KCLT\" readonly>";
					break;
				case "DCA": // SYR-DCA // Updated 09-06-2025
					result += "<!-- Updated 09-06-2025 P -->"
					result += "<br/><br/><b>Faa Pref Route (Avg FL260):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSYR SYR PTAKI STUBN PSB SKILS5 KDCA\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR HNK MXE CLIPR3 KDCA\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR SYR JHW AIR BUCKO FRDMM7 KDCA\" readonly>";
					break; 
				case "DFW": // SYR-DFW // Updated 02-28-2026
			result += "<!-- Updated 02-28-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSYR GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSYR SYR KELTI Q816 HOCKE Q824 FNT J94 OBK MZV SGF FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSYR PTAKI CNTER J59 PSB Q71 BOBBD VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North via MCW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSYR KELTI Q816 OMRAK Q935 MONEE DABJU J68 BAE J16 MCW OVR ICT HOFFF VKTRY2 KDFW\" readonly>";
					break;
				case "LGA": // SYR-LGA // Updated 09-06-2025
					result += "<!-- Updated 09-06-2025 P -->"
					result += "<br/><br/><b>Div Recovery:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSYR RKA HAARP4 KLGA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KSYR SYR J63 HUO KLGA\" readonly>";
					break;
				case "ORD": // SYR-ORD // Updated 12-11-2025
					result += "<!-- Updated 12-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSYR DINES FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>"; // CDR YZ
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR NOVON SIKBO NOSIK ZOHAN OBSTR WYNDE3 KORD\" readonly>"; // CDR 2N
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR SYR J59 PSB QUARM Q62 WATSN WATSN4 KORD\" readonly>";
					result += "<br/><br/>NW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR NOVON KENPA GRB SHIKY FYTTE7 KORD\" readonly>"; // CDR K2
					// KSYR SYR JHW DJB KORD
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>CAN KENPA WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR DINES WOZEE KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR NOVON KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR NOVON SIKBO KENPA GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 5<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR DINES WOZEE KENPA OBSTR WYNDE3 KORD\" readonly>";
					result += "<br/>CAN KENPA WEST 6<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR NOVON KENPA OBSTR WYNDE3 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR DINES WOZEE NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR NOVON SIKBO NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>CAN NOSIK WEST 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KSYR NOVON KENLU NOSIK ZOHAN GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>LAKE ERIE WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KSYR DINES FARGN CHAAP Q436 KAYYS WYNDE3 KORD\" readonly>";
					break;
				case "PHL": // SYR-PHL // Updated 12-11-2025
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KSYR SYR T307 STUBN T440 LOPEZ LVZ SPUDS7 KPHL\" readonly>";
					break;
/* FOS ROUTES: SYR-PHL
KSYR SYR V29 CFB SPUDS7 KPHL
KSYR SYR V29 LVZ V613 FJC T221 MAZIE KPHL
*/
			}
		break; // End of SYR

		case "TLH":
			switch(arvl) {
				case "CLT": // TLH-CLT // Updated 05-03-2026
					result += "<!-- Updated 05-03-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KTLH PZD MCN PONZE BANKR8 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTLH OTK AYS CHECR STOCR7 KCLT\" readonly>";
					break;
			}
		break; // End of SPS

		case "TPA":
			switch(arvl) {
				case "CLT": // TPA-CLT // Updated 01-29-2026
					result += "<!-- Updated 01-29-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO TWINS PONZE BANKR8 KCLT\" readonly>"; // CDR B0
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO SAV CHECR STOCR7 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN BULZI CSG BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD CRMIN MZULO HESTA LENDS GRUBR Y299 SEELO OGGRE Y436 PITRW STOCR7 KCLT\" readonly>"; // CDR C0
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO SAV FLO RASLN1 KCLT\" readonly>";
					break;
				case "DCA": // TPA-DCA // Updated 12-11-2025
					result += "<!-- Updated 12-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO Q99 OGRAE FUUFF WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD CRMIN MZULO HESTA LENDS GRUBR Y299 SEELO GARIC RANAY TANJA WAVES CAPSS4 KDCA\" readonly>"; // CDR C0
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN BRUTS Q118 THRSR BOBBD Q71 KONGO Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/><br/>East/Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD MZULO HESTA ETECK PELCN ROWSY Y494 SILLY LYNUS B24 DASHA ATR LAFLN DEALE3 KDCA\" readonly>";
					result += "<br/><br/>FL TO NE 2<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN JOHNN Q118 THRSR BOBBD TONIO Q34 SITTR TRUPS6 KDCA\" readonly>";
					result += "<br/>FL TO NE 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD MZULO HESTA LENDS OGGRE Y436 PITRW SARKY Q113 AARNN WAVES CAPSS4 KDCA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA TAY AMG CAE RDU RIC IRONS7 KDCA\" readonly>";
					break;
				case "DFW": // TPA-DFW // Updated 02-01-2026
					result += "<!-- Updated 02-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA DORMR3 FROOT ROZZI Y280 REDFN Q105 HRV J58 AEX PNUTS WHINY4 KDFW\" readonly>"; // CDR D0
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN PATOY Q116 JAWJA CABLO DEFUN J2 CEW J50 AEX PNUTS BEREE3 KDFW\" readonly>"; // CDR E0
					result += "<br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN PATOY Q116 MEMFS LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA DORMR3 CIGAR DTSCK ALGAE PEGLG VUH IAH CRIED BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA SZW CEW J50 MCB MLU YEAGR4 KDFW\" readonly>";
					break;
				case "LGA": // TPA-LGA // Updated 12-11-2025
					result += "<!-- Updated 12-11-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO Q99 POLYY DADDS Q87 HURTS PROUD2 KLGA\" readonly>"; // CDR B0
					result += "<br/><br/>East/OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD CRMIN MZULO HESTA LENDS GRUBR Y299 SEELO GARIC Q107 HURTS PROUD2 KLGA\" readonly>"; // CDR C0
					result += "<br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN BRUTS Q118 THRSR VXV KONGO Q71 PSB MIP4 KLGA\" readonly>";
					break;
				case "MIA": // TPA-MIA // Updated 01-22-2026
					result += "<!-- Updated 01-22-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL250):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA GANDY8 SABEE FROGZ5 KMIA\" readonly>"; // CDR G0
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD CRMIN DDANY CSTAL3 KMIA\" readonly>"; // CDR C2
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA RSW PALMZ2 KMIA\" readonly>";
					break;
				case "MCO": // TPA-MCO // Updated 06-28-2025
					result += "<!-- Updated 06-28-2025 MP -->"
					result += "<br/><br/><b>Div Recovery (Max FL090):</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KTPA PRICY MINEE KMCO\" readonly>";
					break; 
				case "ORD": // TPA-ORD // Updated 12-15-2025
					result += "<!-- Updated 12-15-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA ENDED2 LACEN BRUTS Q118 HEVAN BONNT VEECK5 KORD\" readonly>"; // CDR E0
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO TWINS SPA J83 APE J178 FWA WATSN4 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN PATOY Q116 VLKNN GETME J151 FAM FTZ TRTLL6 KORD\" readonly>";
					result += "<br/><br/>West/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA DORMR3 FROOT ROZZI Y280 LEV SQS FTZ TRTLL6 KORD\" readonly>";
					break;
				case "PHL": // TPA-PHL // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/>OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD CRMIN MZULO HESTA LENDS PELCN Y309 FLRDA IDOLS SKARP Q101 KALDA ZJAAY JIIMS4 KPHL\" readonly>";
					// FOS RTE: KTPA MLB LENDS GRUBR Y299 SEELO WAALT Q131 PRONI Q117 SAWED Q97 ZJAAY JIIMS4 KPHL
					result += "<br/>West/ZDC Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN BRUTS Q118 THRSR VXV KONGO Q71 EMNEM JST BOJID4 KPHL\" readonly>";
					// FOS RTE: KTPA BAYPO2 CAMJO IRQ SPA BKW GEFFS Q71 EMNEM JST BOJID4 KPHL
					result += "<br/><br/>Full OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD MZULO HESTA ETECK PELCN ROWSY Y494 SILLY LYNUS B24 DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/><br/>ATL NORTH 1<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA CROWD8 CROWD MLB ETECK OZENA ROWSY OTTNG HAAYY WICKE DASHA JIIMS4 KPHL\" readonly>";
					result += "<br/>FL TO NE 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO TWINS BURGG Q22 BEARI BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/>FL TO NE 3<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA BAYPO2 CAMJO TWINS SPA J83 APE JST BOJID4 KPHL\" readonly>";
					result += "<br/>FL TO NE 4<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA CROWD MZULO HESTA ETECK GRUBR OGGRE Y436 PITRW LCAPE ALWZZ OGRAE Q99 PEETT BBDOL PAATS4 KPHL\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA TAY CAE RDU RIC SWL VCN9 KPHL\" readonly>";
					break;
				case "PHX": // TPA-PHX // Updated 12-15-2025
					result += "<!-- Updated 12-15-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA DORMR3 FROOT ROZZI Y280 LEV J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN PATOY Q116 JAWJA CABLO DEFUN J2 IAH J86 ELP DRRVR PINNG1 KPHX\" readonly>"; // CDR E0
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA ENDED2 LACEN PATOY Q116 VLKNN YAALL J14 PNH J6 ZUN EAGUL6 KPHX\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTPA DORMR3 FROOT BUNNZ Y290 BLVNS LLARE PSX SAT J138 FST J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/>Full OW via SAT<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA DORMR3 CIGAR DTSCK ALGAE PEGLG PSX SAT J138 FST J86 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/>Full OW via CRP<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTPA DORMR3 CIGAR DTSCK ALGAE PEGLG CRP KH87A FST J2 ELP DRRVR PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTPA SZW CEW J2 IAH J86 ELP J50 SSO SUNSS8 KPHX\" readonly>";
					break;
			}
		break; // End of TPA

		case "TUL":
			switch(arvl) {
				case "CLT": // TUL-CLT // Updated 09-14-2025
					result += "<!-- Updated 09-14-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUL MAYJI RZC Q36 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUL SGF FAM BWG SKYWA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUL LIT J14 YAALL VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUL RZC ARG BNA VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // TUL-DFW // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL220):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUL PEJAY AXXEE SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUL RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUL IRW HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"KTUL FSM FINGR9 KDFW\" readonly>";
					break;
				case "ORD": // TUL-ORD // Updated 05-01-2026
					result += "<!-- Updated 05-01-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 05-01-2026
					result += "<br/><input style=\"width:75%\" value=\"KTUL SGF WELTS SHAIN2 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUL TUL J46 SOPIE Q68 RAMRD IIU HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUL TUL J25 MCI J26 IRK BENKY6 KORD\" readonly>";
					break;
				case "TUL": // TUL-TUL // Updated 02-28-2026
					result += "<!-- Updated 02-28-2026 P -->";
					result += "<br/><br/><b>Standard FCF:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUL TUL V73 FRAKS ICT HUSKA TUL KTUL\" readonly>";
					result += "<br/><br/>40 Mins: <input style=\"width:75%\" value=\"KTUL ICT KTUL\" readonly>";
					result += "<br/>50 Mins: <input style=\"width:75%\" value=\"KTUL TUL V73 FRAKS ICT HUSKA TUL KTUL\" readonly>";
					result += "<br/>60 Mins: <input style=\"width:75%\" value=\"KTUL IRW IFI ICT KTUL\" readonly>";
					result += "<br/><br/>90 Mins: <input style=\"width:75%\" value=\"KTUL TUL J78 PNH J78 TUL KTUL\" readonly>";
					result += "<br/>120 Mins/MAUI Test: <input style=\"width:75%\" value=\"KTUL TUL V73 ICT J182 GLD J182 ICT V73 TUL KTUL\" readonly>";
					result += "<br/>3 Hrs: <input style=\"width:75%\" value=\"KTUL MEM J71 COWES SPI J80 MCI J26 ICT J21 IRW KTUL\" readonly>";
					break;
			}
		break; // End of TUL

		case "TUS":
			switch(arvl) {
				case "DFW": // TUS-DFW // Updated 12-19-2025
					result += "<!-- Updated 12-19-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUS BURRO5 NOCHI EWM J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS BURRO5 NOCHI SSO J104 ONM CNX J74 TXO TURKI VKTRY2 KDFW\" readonly>"; // CDR JE
					result += "<br/>DFW BGTOE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS BURRO5 NOCHI ELP J86 JCT GUTZZ BOOVE7 KDFW\" readonly>"; // CDR BG
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUS TUS9 MESCA SSO J104 ONM CNX J74 TXO UKW7 KDFW\" readonly>";
					result += "<br/><br/><b>Playbooks:</b>";
					result += "<br/>DFW BGTOE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS BURRO5 NOCHI ELP J86 JCT GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW BOOVE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS SSO J104 ONM CNX J74 TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/>DFW VKTRY<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS BURRO5 NOCHI EWM J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS BURRO5 NOCHI ELP J86 JCT CWK TNV STUFT BEREE3 KDFW\" readonly>";
					break;
				case "LAX": // TUS-LAX // Updated 03-14-2026
					result += "<!-- Updated 03-14-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUS BURRO5 GBN J104 WLVRN ESTWD HLYWD1 KLAX\" readonly>"; // CDR ZZ
					// result += "<br/><br/><b>Non RNAV</b>";
					break;
				case "ORD": // TUS-ORD // Updated 03-14-2026
					result += "<!-- Updated 03-14-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 05-17-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\" value=\"KTUS WLDKT4 SSO J104 FTI J18 GCK J96 IRK BENKY6 KORD\" readonly>"; // CDR JV
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS WLDKT4 SSO J104 FTI TBE GLD OBH FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS BURRO5 NOCHI EWM J66 ABI MLC RZC SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/>ORD JVL 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS SSO J104 FTI J18 GCK J96 IRK BENKY6 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS SSO J104 ONM CNX J74 IRW J98 SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/>ORD NO BENKY 2<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTUS SSO J104 ONM ABQ J13 FQF BFF J94 ONL FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUS TUS8 REDDY SSO J104 FTI J18 GCK J96 IRK BDF8 KORD\" readonly>";
					break;
				case "PHX": // TUS-PHX // Updated 02-27-2026
					result += "<!-- Updated 02-27-2026 P -->";
					result += "<br/><br/><b>Div Recovery (Avg FL160):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUS BURRO5 HOTTT PINNG1 KPHX\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTUS TUS9 BAYBI SUNSS8 KPHX\" readonly>";
					break;
			}
		break; // End of TUS

		// TODO TVC

		case "TYS":
			switch(arvl) {
				case "CLT": // TYS-CLT // Updated 10-30-2025
					result += "<!-- Updated 10-30-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL230):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTYS COMDY FILPZ7 KCLT\" readonly>";
					result += "<br/><b>Might need to disable proc alt limits or use KTYS-VXV-COMDY...<\/b>";
					result += "<br/><br/>South: <input style=\"width:75%\" value=\"KTYS ODF BANKR BANKR5 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTYS VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // TYS-DFW // Updated 11-07-2025
					result += "<!-- Updated 11-07-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTYS SYI MEMFS LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTYS BNA J46 ARG FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTYS RMG VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North/ZME Avoid<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTYS VXV J99 IIU J78 TUL KLAWW VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>DFW EAST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTYS VXV THRSR JAMMR MERDN MCB AEX DAS IAH CRGER GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/>DFW WEST 1<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTYS VLKNN Q30 IZAAC YUYUN BEREE3 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTYS SYI MEM J66 LIT BYP WILBR9 KDFW\" readonly>";
					break;
				case "MIA": // TYS-MIA // Updated 12-21-2026
					result += "<!-- Updated 12-21-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTYS LORNN THRSR HONID FROGZ5 KMIA\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KTYS VXV SPA CAE WURFL Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					break;
				case "ORD": // TYS-ORD // Updated 12-23-2025
					result += "<!-- Updated 12-23-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KTYS VXV HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTYS VXV HVQ APE FWA WATSN4 KORD\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KTYS BNA FAM FTZ TRTLL6 KORD\" readonly>";
					// KTYS SWAPP J89 KURTZ VHP MZZ KORD
					break;
			}
		break; // End of TYS

		case "VPS":
			switch(arvl) {
				case "CLT": // VPS-CLT // Updated 02-18-2026
					result += "<!-- Updated 02-18-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KVPS CORKY ACORI CSG BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><b style=\"color:orange\">Check profile- if Rose Hill SUA is active, fkeys will duck you under the SUA<\/b>";
					result += "<br/>Rose Hill SUA active: <input style=\"width:75%\" value=\"KVPS CORKY MGM BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KVPS CORKY MGM KT24O TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KVPS CORKY DEFUN CABLO HEPAR SAV CHECR STOCR7 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KVPS CORKY GONDR SHAKK WUDEE LORNN VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // VPS-DFW // Updated 11-26-2025
					result += "<!-- Updated 11-26-2025 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KVPS CEW MCB PNUTS BEREE3 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KVPS CEW MEI SQS FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KVPS CEW J2 LSU LFK CRIED WHINY4 KDFW\" readonly>";
					result += "<br/><br/>North via MEM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"VPS CEW PIGON VUZ J151 BEATS MEM J66 LIT MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/>SW Arvl<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KVPS CEW SJI Q56 PEKON J86 SPURS AGJ GUTZZ BOOVE7 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KVPS CEW J50 MCB AEX YEAGR4 KDFW\" readonly>";
					break;
			}
		break; // End of VPS

		case "VQQ":
			switch(arvl) {
				case "MIA": // VQQ-MIA // Updated 05-09-2026
					result += "<!-- Updated 05-09-2026 P -->";
					result += "<br/><br/><b>Standard Route (Avg FL300):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KVQQ SAWGY PRMUS DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KVQQ BOCAP JAYJA BROMO FROGZ5 KMIA\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KVQQ CRG DEBRL TARPN3 KMIA\" readonly>";
					break;
			}
		break; // End of VQQ
		
		case "XNA":
			switch(arvl) {
				case "CLT": // XNA-CLT // Updated 02-28-2026
					result += "<!-- Updated 02-28-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"KXNA RZC Q36 BNA TAZZA FILPZ7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KXNA SGF FAM J78 IIU TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KXNA RZC LIT IZAAC Q30 VLKNN THRSR BESTT JONZE8 KCLT\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KXNA RZC ARG BNA VXV LIINN1 KCLT\" readonly>";
					break;
				case "DFW": // XNA-DFW // Updated 02-05-2026
					result += "<!-- Updated 02-05-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route (Avg FL240):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KXNA KOMMA RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KXNA TUL IFI HOFFF VKTRY2 KDFW\" readonly>";
					// result += "<br/><br/>DFW SEEVR1: <input style=\"width:75%\" value=\"KXNA TUL PER HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\" value=\"KXNA FSM FINGR9 KDFW\" readonly>";
					break;
				case "ORD": // XNA-ORD // Updated 11-27-2026
					result += "<!-- Updated 11-27-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KXNA EOS SGF WELTS TRTLL6 KORD\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"KXNA HRO TWITS Q36 SWAPP HELUB Q118 HEVAN BONNT VEECK5 KORD\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"KXNA EOS BUM J87 IRK BENKY6 KORD\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\"; value=\"KXNA SGF BAYLI BDF9 KORD\" readonly>";
					break;
			}
		break; // End of XNA

		case "YEG":
			switch(arvl) {
				case "DFW": // YEG-DFW // Updated 04-10-2026
					result += "<!-- Updated 04-10-2026 P -->";
					result += "<br/><br/><b>CFS:</b>";
					result += "<br/><input style=\"width:75%\" value=\"CYEG UKRAM Q957 VOBUK GTF BOY CKW PUB J17 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYEG OMROD IGVUX FUDGY Q862 DURUR Q971 MOT ONL ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYEG UKRAM Q957 RIGAD OTARA Q931 IPTAN FCA DBS J52 OCS J206 DBL TBE J17 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>NE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYEG OMROD IGVUX FUDGY Q862 DURUR Q971 MOT ABR J45 FSD OVR TUL HITUG SEEVR4 KDFW\" readonly>";
					result += "<br/>SW Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYEG UKRAM Q957 RIGAD OTARA Q931 IPTAN FCA DBS JNC J15 CME BGS GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"CYEG TOVIS YEA GGW MLS GCC ECS LBF HYS IRW UKW4 KDFW\" readonly>";
					break;
			}
		break; // End of YEG

		// YKM skipped
		// YOW skipped

		case "YUL":
			switch(arvl) {

				// TODO CLT

				case "DFW": // YUL-DFW // Updated 04-10-2026
					result += "<!-- Updated 04-10-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 06-03-2025
					result += "<br/><br/>CFS: <input style=\"width:75%\"; value=\"CYUL FAWNS BUGSY SYR GONZZ Q29 KLYNE PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYUL KESKA SAVEX Q806 BOBTA DERLO CRL BVT STL RZC FSM KOMMA RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYUL FAWNS BUGSY SYR J59 PSB Q71 GEFFS HVQ Q68 LITTR MEEOW FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYUL KESKA SAVEX KANUR LETAK Q848 SLLAP BAE DSM PWE ICT HOFFF VKTRY2 KDFW\" readonly>";
					result += "<br/>South via SQS<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYUL FAWNS BUGSY ALB J6 SAX LANNA J48 CSN FANPO Q40 BFOLO SQS YUYUN BEREE3 KDFW\" readonly>";
					break;

				// TODO LGA
				// TODO ORD

				case "MIA": // YUL-MIA // Updated 04-10-2026
					result += "<!-- Updated 04-10-2026 P -->";
					result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"CYUL FAWNS BUGSY PONCT Q437 CRPLR BGBRD Q101 SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					result += "<br/><br/>Non OW<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYUL FAWNS BUGSY PONCT Q437 CRPLR PAACK Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYUL KESKA SAVEX Q806 GGUCE DJB ROD VOSTK Q118 THRSR HONID FROGZ5 KMIA\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"CYUL FAWNS BUGSY PONCT BIZEX Q75 GSO Q83 JEVED Q97 KENLL OMN ANNEY4 KMIA\" readonly>";
					break;
			}
		break; // End of YUL

		case "YVR":
			switch(arvl) {
				case "DFW": // YVR-DFW // Updated 09-15-2025
					result += "<!-- Updated 09-15-2025 MP -->"
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-15-2025
					result += "<br/><br/>CFS: <span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J5 SUMMA J54 BOI J15 JNC ALS PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J5 SEA NORMY MODDA STEVS Q150 DDRTH FQF J20 HGO EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J5 SEA J523 IMB J15 JNC FTI TXO TURKI VKTRY2 KDFW\" readonly>";
					result += "<br/><b>For Southwest Arrival: ...J15 CME BGS GEEKY BOOVE7 KDFW<\/b>";
					result += "<br/><br/>North via RAP<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J52 GEG J136 BIL RAP HYS IRW IBAKE VKTRY2 KDFW\" readonly>";
					result += "<br/>South via EWM<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J5 SEA J1 AVE J6 PMD J65 BLH J169 TFD J50 SSO J4 INK GEEKY BOOVE7 KDFW\" readonly>";
					// result += "<br/><br/><b>Non RNAV</b>";
					// result += "<br/><input style=\"width:75%\" value=\"CYVR HUH MWH LEZLE LKT OCS DBL TBE PNH UKW8 KDFW\" readonly>";
					break;
				case "LAX": // YVR-LAX // Updated 09-15-2025
					result += "<!-- Updated 09-15-2025 MP -->"
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-15-2025
					result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"CYVR YVR J5 SEA JINMO Q7 JAGWA BURGL IRNMN2 KLAX\" readonly>";
					result += "<br/><b style=\"color:orange\">IRNMN2 arvl only good if LAX is landing west<\/b>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J5 SEA J523 IMB Q35 WINEN Q73 GUNTR Q96 PURSE BOGET2 KLAX\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J5 SEA J1 OAK BURGL IRNMN2 KLAX\" readonly>";
					break;
				case "ORD": // YVR-ORD // Updated 09-15-2025
					result += "<!-- Updated 09-15-2025 MP -->"
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA Pref route as of 09-15-2025
					result += "<br/><br/>CFS: <input style=\"width:75%\"; value=\"CYVR YVR J52 GEG J136 BIL J16 FSD FOD MYRRS FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J52 GEG J136 MLP J70 LWT MLS J90 RWF HSTIN Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J5 SEA J20 FQF J80 MCI J26 IRK BENKY6 KORD\" readonly>";
					result += "<br/><br/>North via FAR<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYVR YVR J52 GEG J136 MLP J36 HILGR Q140 CESNA SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/><br/><b>Non RNAV</b>";
					result += "<br/><input style=\"width:75%\"; value=\"CYVR YVR J52 GEG J136 BIL J16 FSD MCW JVL1 KORD\" readonly>";
					break;
			}
		break; // End of YVR

		case "YYC":
			switch(arvl) {
				case "CLT": // YYC-CLT // Updated 09-12-2025
					result += "<!-- 09-12-2025 MP -->";
					result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"CYYC STAMP2 NOSIV Q909 PEMDU GGW DIK J70 ABR ALO RBS VHP J24 FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 LOMLO Q961 DAPOP PETBO MOT FAR J36 ODI J30 JOT BVT FLM TAFTT PARQR7 KCLT\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK KEETA DLN J9 DBS J52 OCS FQF J80 HLC SLN BUM J112 FAM BNA TAZZA FILPZ7 KCLT\" readonly>";
					break;
				case "DFW": // YYC-DFW // Updated 09-12-2025
					result += "<!-- 09-12-2025 MP -->";
					result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK GTF BOY CKW PUB J17 PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>East<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK GTF J13 CYS LAA EZEEE MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/>West<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK KEETA DLN J9 TCH J15 JNC CIM PNH MDANO VKTRY2 KDFW\" readonly>";
					result += "<br/><br/>NE Arvl<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK GTF J36 DIK J70 ABR J45 FSD OVR J41 MCI BUM RZC FSM RRNET SEEVR4 KDFW\" readonly>";
					break;
				case "ORD": // YYC-ORD // Updated 09-12-2025
					result += "<!-- Updated 09-12-2025 MP -->";
					result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"CYYC STAMP2 NOSIV Q909 PEMDU GGW DIK ABR HSTIN Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 LOMLO Q961 DAPOP DURUR SEGAP HML DLH SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK GTF J13 BIL JELRO Q156 ZZIPR FYTTE7 KORD\" readonly>";
					result += "<br/><br/>North via DLH<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 LOMLO Q979 TULOV IMOTA ELTAX Q908 KOBID Q845 OTLUR Q834 DLH IWD GRB SHIKY FYTTE7 KORD\" readonly>";
					result += "<br/>South via ONL<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK GTF J13 BIL J151 ONL Q122 VIGGR ALO MYRRS FYTTE7 KORD\" readonly>";
					break;
				case "LGA": // YYC-LGA // Updated 09-12-2025
					result += "<!-- Updated 09-12-2025 MP -->";
					result += "<br/><br/>CFS: <input style=\"width:75%\" value=\"CYYC STAMP2 NOSIV Q909 PEMDU GGW ABR J90 RWF J34 WOOST J146 ETG MIP4 KLGA\" readonly>";
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 NOSIV Q909 PEMDU GGW WILTN Q140 EXTOL RKA HAARP4 KLGA\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYC STAMP2 GADKI Q957 VOBUK GTF J13 BIL J151 ONL DSM IOW J146 ETG MIP4 KLGA\" readonly>";
					break;
			}
		break; // End of YYC

		case "YYZ":
			switch(arvl) {
				case "CLT": // YYZ-CLT // Updated 02-25-2026
					result += "<!-- Updated 02-25-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"CYYZ BETES3 FOXEE Q145 HVQ LNDIZ PARQR7 KCLT\" readonly>";
					result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ BETES3 AIRRA MOL AIROW CHSLY9 KCLT\" readonly>";
					result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ MIXUT7 GNTRY ROD FLM SKYWA FILPZ7 KCLT\" readonly>";
					// result += "<br/><br/>West via EMI<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ RIGUS5 PSB J61 EMI J48 CSN GVE AIROW CHSLY9 KCLT\" readonly>";
					break;
				case "DCA": // YYZ-DCA // Updated 02-25-2026
					result += "<!-- Updated 02-25-2026 P -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"CYYZ RIGUS5 PSB SKILS5 KDCA\" readonly>"; // CDR P1
					// result += "<br/><br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ DEDKI5 TULEG PONCT BIZEX Q75 MXE CLIPR3 KDCA\" readonly>"; // CDR E1
					// result += "<br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ MIXUT7 GNTRY DJB AIR J34 BUCKO FRDMM7 KDCA\" readonly>"; // CDR S2
					result += "<br/><br/>DC North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ MIXUT7 GNTRY DJB AIR J34 BUCKO FRDMM7 KDCA\" readonly>";
					break;
				case "DFW": // YYZ-DFW // Updated 07-01-2026
					result += "<!-- Updated 07-01-2026 P -->";
					// result += "<br/><br/><b>Faa Pref Route:</b>"; // No FAA pref route as of 04-14-2025
					result += "<br/><br/>NRP: <input style=\"width:75%\"; value=\"CYYZ MIXUT7 GNTRY DJB ROD PXV J131 LIT FEWWW SEEVR4 KDFW\" readonly>"; // Based on CDR P1
					result += "<br/><br/>North<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYZ GOPUP4 HOCKE Q824 FNT GIJ RBS J19 STL FSM RRNET SEEVR4 KDFW\" readonly>";
					result += "<br/>South<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYZ BETES3 FOXEE Q145 HVQ Q68 LITTR FEWWW SEEVR4 KDFW\" readonly>";
					result += "<br/><br/>North via BAE<span style=\"color:green\"> (Ok to File)</span>: <input style=\"width:75%\" value=\"CYYZ GOPUP4 SLLAP BAE DBQ IRK J87 TUL KLAWW VKTRY2 KDFW\" readonly>";
					break;
				case "JFK": // YYZ-JFK // Updated 07-15-2025
					result += "<!-- Updated 07-15-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"CYYZ KEPTA3 BMPAH AEVON EXTOL Q140 YODAA IGN IGN1 KJFK\" readonly>"; // CDR P1
					result += "<br/><br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ BETES3 ERI HOXIE J70 JHW Q476 WLKES PUCKY1 KJFK\" readonly>"; // CDR S1
					break;
				case "LGA": // YYZ-LGA // Updated 07-15-2025
					result += "<!-- Updated 07-15-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"CYYZ KEPTA3 BMPAH AEVON AUDIL RKA HAARP4 KLGA\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ DEDKI5 TULEG RKA HAARP4 KLGA\" readonly>"; // CDR E1
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ BETES3 ERI TEESY J146 ETG MIP4 KLGA\" readonly>"; // CDR S1
					break;
				case "MIA": // YYZ-MIA // Updated 07-15-2025
					result += "<!-- Updated 07-15-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"CYYZ BETES3 AIRRA Q103 SLOJO EFFAY Q83 JEVED Q97 DEBRL CSTAL3 KMIA\" readonly>";
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ MIXUT7 GNTRY DJB J85 SPA QUIWE Q93 DEBRL CSTAL3 KMIA\" readonly>"; // CDR S2
					result += "<br/>East/OW<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ KEPTA3 BMPAH ETG PYTON Q129 YERBA SKARP Y313 HOAGG BNFSH3 KMIA\" readonly>";
					break;
				case "ORD": // YYZ-ORD // Updated 07-15-2025
					result += "<!-- Updated 07-15-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"CYYZ GOPUP4 HOCKE FNT WYNDE3 KORD\" readonly>"; // CDR P1
					result += "<br/><br/>North<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ URSAL4 KASED TVC WYNDE3 KORD\" readonly>"; // CDR N1
					result += "<br/>South<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ BETES3 ERI DORET WWSHR WEEVR Q62 WATSN WATSN4 KORD\" readonly>"; // CDR S2
					break;
				case "PHL": // YYZ-PHL // Updated 07-15-2025
					result += "<!-- Updated 07-15-2025 MP -->";
					result += "<br/><br/><b>Faa Pref Route:</b>";
					result += "<br/><input style=\"width:75%\" value=\"CYYZ RIGUS5 PSB BOJID4 KPHL\" readonly>"; // CDR P1
					result += "<br/><br/>West<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ BETES3 ERI JST BOJID4 KPHL\" readonly>"; // CDR S1
					result += "<br/>East<span style=\"color:red\"> (Coord Req)</span>: <input style=\"width:75%\" value=\"CYYZ KEPTA3 BMPAH CFB SPUDS7 KPHL\" readonly>"; // CDR E2
					break;
			}
		break; // End of YYZ
	}
	return result + cdr_obj_str;
}
