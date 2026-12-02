const SHEET_NAME = "TRAFFIC_LIGHTS"
const ALLOWED_SIGNALS = ["red", "yellow", "green"]

function getTrafficLightsSheet_() {
  const spreadsheetId = PropertiesService
    .getScriptProperties()
    .getProperty("DB_SPREADSHEET_ID")

  if (!spreadsheetId) {
    throw new Error("DB_SPREADSHEET_ID script property is missing")
  }

  const sheet = SpreadsheetApp
    .openById(spreadsheetId)
    .getSheetByName(SHEET_NAME)

  if (!sheet) {
    throw new Error("Sheet TRAFFIC_LIGHTS not found")
  }

  return sheet
}

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON)
}

function jsonOk_(data) {
  return json_({
    ok: true,
    data: data,
    error: null,
  })
}

function jsonError_(code, message) {
  return json_({
    ok: false,
    data: null,
    error: {
      code: code,
      message: message,
    },
  })
}

function listTrafficLights_() {
  const sheet = getTrafficLightsSheet_()
  const rows = sheet.getDataRange().getValues()
  const items = []

  for (let i = 1; i < rows.length; i++) {
    const id = String(rows[i][0]).trim()
    const currentSignal = String(rows[i][1]).trim()

    if (!id) {
      continue
    }

    items.push({
      id: id,
      currentSignal: currentSignal,
    })
  }

  return items
}

function doGet(e) {
  try {
    const action = e?.parameter?.action

    if (action !== "list") {
      return jsonError_("unknown_action", "Unsupported action")
    }

    return jsonOk_({
      trafficLights: listTrafficLights_(),
    })
  } catch (error) {
    return jsonError_("storage_error", error.message)
  }
}

function doPost(e) {
  try {
    const command = JSON.parse(e?.postData?.contents || "{}")

    if (command.action !== "updateState") {
      return jsonError_("unknown_action", "Unsupported action")
    }

    const id = typeof command.id === "string" ? command.id.trim() : ""
    if (!id) {
      return jsonError_("invalid_id", "Traffic light id is required")
    }

    const signal = typeof command.currentSignal === "string" ? command.currentSignal.trim() : ""
    if (!ALLOWED_SIGNALS.includes(signal)) {
      return jsonError_("invalid_signal", "Unsupported traffic-light signal")
    }

    const sheet = getTrafficLightsSheet_()
    const rows = sheet.getDataRange().getValues()
    let targetRow = -1

    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]).trim() === id) {
        targetRow = i + 1
        break
      }
    }

    if (targetRow === -1) {
      return jsonError_("not_found", "Traffic light not found")
    }

    sheet.getRange(targetRow, 2).setValue(signal)

    return jsonOk_({
      trafficLight: {
        id: id,
        currentSignal: signal,
      },
    })
  } catch (error) {
    return jsonError_("bad_request", error.message)
  }
}