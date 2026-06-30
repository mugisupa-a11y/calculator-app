# API 仕様書

## POST /api/calculations
計算結果を保存する

### Request JSON
{
  "expression": "12 + 7 * 3",
  "result": 33
}

### Response JSON
{
  "id": 1,
  "expression": "12 + 7 * 3",
  "result": 33,
  "created_at": "2026-06-30T06:00:00Z"
}

---

## GET /api/calculations
履歴を取得する

### Response JSON
[
  {
    "id": 1,
    "expression": "12 + 7 * 3",
    "result": 33,
    "created_at": "2026-06-30T06:00:00Z"
  }
]

---

## DELETE /api/calculations/:id
履歴を削除する

### Response JSON
{
  "message": "deleted",
  "id": 1
}
