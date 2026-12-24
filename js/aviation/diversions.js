diversions = function(dptr = "XXX", arvl = "XXX", tail = null, ac_type = null, result = "") {
	dptr = ((dptr.length == 4) ? convert_iata(dptr) : dptr);
	arvl = ((arvl.length == 4) ? convert_iata(arvl) : arvl);
	
	switch(dptr) {
		case "ABE":
			switch(arvl) {
				case "PHL": // ABE-PHL // Updated 05-07-2026
					result += "<!-- Updated 05-07-2026 P -->";
					result += "<br/><br/>Div Recovery:</b>";
					result += "<br/><input style=\"width:75%\"; value=\"KABE MAZIE KPHL\" readonly>";
					// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 05-07-2026
					break;
			}
		break; // End of ABE

		case "RDU":
			switch(arvl) {
				case "ORF": // RDU-ORF // Updated 12-24-2026
					result += "<!-- Updated 12-24-2026 P -->";
					result += "<br/><br/><b>Div Recovery (Avg FL150):</b>";
					result += "<br/><input style=\"width:75%\" value=\"KRDU HURIC4 HURIC NUTZE KOHLS1 KORF\" readonly>";
					// result += "<br/><br/><b>CDRS</b>"; // No CDRs as of 12-24-2026
					break;
			}
		break; // End of RDU
	}
	return result;
}
