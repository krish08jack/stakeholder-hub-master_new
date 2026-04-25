export const GOOGLE_SHEET_CONFIG = {
  sheetId: "https://onewri-my.sharepoint.com/:x:/r/personal/krishan_sharma_wri_org/Documents/WRI%20RJ%20Stakeholder%20Tool/Stakeholder-Hub.xlsx?d=w19381ad4549b4134a8bbe4e765969894&csf=1&web=1&e=F4tMdl",
  
  // Sheet names and their corresponding state names (as they appear in sheets)
  stateSheets: {
    "National": "National", // Use sheet names instead of GIDs for SharePoint
    "Rajasthan": "Rajasthan",
    "Madhya Pradesh": "Madhya Pradesh",
    // "Full State Name": "Sheet Name", // Add new states here as they're created
  },
  
  getCsvUrl(sheetName) { 
    // For SharePoint OneDrive Excel files, we need to construct the CSV export URL
    // Format: base URL with sheet parameter
    const baseUrl = this.sheetId.split('?')[0]; // Remove query params
    return `${baseUrl}?action=embedview&wdExportFormat=csv&wdSheet=${encodeURIComponent(sheetName)}`;
  },
  
  // Helper: Get all sheet names from stateSheets config
  getAllStateSheetNames() {
    return Object.values(this.stateSheets);
  },
  
  // Helper: Get state name from sheet name
  getStateFromSheetName(sheetName) {
    for (const [state, stateSheet] of Object.entries(this.stateSheets)) {
      if (stateSheet === sheetName) return state;
    }
    return null;
  },
  
  // Helper: Get all state names
  getAllStateNames() {
    return Object.keys(this.stateSheets);
  }
};

// New 19-column schema mapping (updated for new Google Sheet)
export const COLUMN_NAMES = {
  id: "ID",
  state: "State",
  organization: "Organisation",
  name: "Name",
  designation: "Designation",
  category: "Sector", // "Sector" in sheet maps to "category" (org type) in dashboard
  mobile: "Mobile",
  officeNo: "Office No.",
  email: "Email",
  influence: "Influence",
  interest: "Interest",
  position: "Position",
  sentiment: "Sentiment",
  priority: "Priority",
  relManager: "Rel. Manager",
  lastInteraction: "Last Interaction",
  nextActionDate: "Next Action Date",
  nextAction: "Next Action",
  notes: "Notes"
};
