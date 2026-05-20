/**
 * Google Apps Script 後端程式碼
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('旅遊扭蛋機 Travel Gacha')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * 呼叫 Gemini API 產生轉蛋結果
 */
function generateTravelGacha(budget, exclude = []) {
  if (budget < 5000 || budget > 1000000) {
    return { success: false, error: "預算必須在 5000 到 1,000,000 之間" };
  }
  const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY') || ""; 
  
  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + apiKey;
  
  const excludeStr = exclude.length > 0 ? `請絕對不要重複以下地點：${exclude.join(', ')}。` : "";

  const prompt = `你是一位精通全球旅遊經濟學與大數據分析的專家。請根據使用者提供的預算 ${budget} 台幣，執行以下邏輯來產生扭蛋結果：

    1. **預算區位判斷**：
       - 請分析 ${budget} 台幣在目前的全球觀光旅遊市場中屬於哪個區位（例如：極低預算、經濟實惠、中端旅遊、高端奢華）。
       - 考慮因素包括：該預算能支撐的飛行距離、當地每日平均消費（住宿、餐飲、交通）。

    2. **目標國家群組篩選**：
       - 根據預算區位，從全球大數據中統整出符合該預算水平的國家名單。
       - 例如：低預算可能集中在東南亞、南亞、東歐或中南美洲部分地區；高預算則可涵蓋北歐、北美、大洋洲或頂級度假島嶼。

    3. **隨機抽取與生成**：
       - 從符合該預算區位的國家名單中，「隨機」抽取一個具體的城市或景點。
       - ${excludeStr}

    4. **輸出詳細內容**：
       - 「目的地」：格式為「國家 - 城市/地點」。
       - 「必吃美食」：該地最具代表性的道地料理。
       - 「必做活動」：該地最值得體驗的活動。
       - 「描述」：生動介紹該地，並**專業地分析**為什麼 ${budget} 元的預算適合在這個目的地進行旅遊（例如：物價優勢、旅遊天數建議等）。

    請僅回傳 JSON 格式：
    {
      "destination": "國家 - 城市/地點",
      "food": "在地特色美食",
      "activity": "在地推薦體驗",
      "description": "生動的描述與預算區位分析說明",
      "imageUrl": "一張與該具體地點相關的高品質 Unsplash 圖片網址"
    }
    
    所有內容請使用繁體中文。`;

  const payload = {
    "contents": [{
      "parts": [{
        "text": prompt
      }]
    }],
    "generationConfig": {
      "responseMimeType": "application/json"
    }
  };

  const options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const json = JSON.parse(response.getContentText());
    const result = JSON.parse(json.candidates[0].content.parts[0].text);
    
    return {
      success: true,
      data: {
        id: Utilities.getUuid(),
        ...result,
        budget: budget,
        unlockedAt: new Date().getTime(),
        isCompleted: false
      }
    };
  } catch (e) {
    return {
      success: false,
      error: e.toString()
    };
  }
}
