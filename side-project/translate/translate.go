package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"
)

type workflowRequest struct {
	WorkflowID string            `json:"workflow_id"`
	Parameters map[string]string `json:"parameters"`
}

type workflowResponse struct {
	Code int             `json:"code"`
	Data json.RawMessage `json:"data"`
	Msg  string          `json:"msg"`
}

type dataPayload struct {
	Result string `json:"result"`
	Title  string `json:"title"`
	Description string `json:"description"`
}

func main() {
	// fileFlag := "/Users/mac/git/ai-wplacewiki-template-main/i18n/pages/colors-palette/en.json"
	fileFlag := "/Users/mac/git/ai-wplacewiki-template-main/side-project/tem/en.json"
	outFlag := "/Users/mac/git/ai-wplacewiki-template-main/side-project/tem"
	tokenFlag := ""
	workflowIDFlag := "7536783837000597542"
	endpointFlag := "https://api.coze.cn/v1/workflow/run"
	timeoutFlag := 10 * time.Minute

	inputFilePath, err := resolveInputFile(fileFlag, "")
	if err != nil {
		exitWithError(err)
	}

	contentBytes, err := os.ReadFile(inputFilePath)
	if err != nil {
		exitWithError(fmt.Errorf("读取文件失败: %w", err))
	}

	inputText := string(contentBytes)

	langMark2LangCode := map[string]string{
		// "葡萄牙语": "pt",
		"德语":   "de",
		"西班牙语": "es",
		"法语":   "fr",
		"乌克兰语": "uk",
		"越南语":  "vi",
		"波兰语":  "pl",
		"日语":   "ja",
		// "瑞士德语": "de_CH",
		"荷兰语":  "nl",
		"俄语":   "ru",
		"土耳其语": "tr",
		"中文": "zh",
	}

	type result struct {
		langMark   string
		langCode   string
		resultText string
		err        error
	}

	resultCh := make(chan result, len(langMark2LangCode))

	sem := make(chan struct{}, 6)

	for langMark, langCode := range langMark2LangCode {
		sem <- struct{}{}
		go func(langMark, langCode string) {
			defer func() { <-sem }()
			fmt.Println("langMark start processing", langMark)
			resultText, err := runWorkflow1(endpointFlag, tokenFlag, workflowIDFlag, inputText, langMark, timeoutFlag)
			resultCh <- result{
				langMark:   langMark,
				langCode:   langCode,
				resultText: resultText,
				err:        err,
			}
		}(langMark, langCode)
	}

	for i := 0; i < len(langMark2LangCode); i++ {
		res := <-resultCh
		if res.err != nil {
			exitWithError(res.err)
		}
		outputPath := outFlag + "/" + res.langCode + ".json"
		if err := os.WriteFile(outputPath, []byte(res.resultText), 0o644); err != nil {
			exitWithError(fmt.Errorf("写入结果文件失败: %w", err))
		}
		fmt.Println("langMark end processing", res.langMark)
	}

	fmt.Printf("已生成结果文件")
}

func resolveInputFile(filePath, dirPath string) (string, error) {
	if strings.TrimSpace(filePath) != "" {
		if err := ensureMarkdownFile(filePath); err != nil {
			return "", err
		}
		return filePath, nil
	}
	if strings.TrimSpace(dirPath) == "" {
		return "", errors.New("请使用 -file 指定 .md 文件，或使用 -dir 指定目录")
	}
	entries, err := os.ReadDir(dirPath)
	if err != nil {
		return "", fmt.Errorf("读取目录失败: %w", err)
	}
	for _, e := range entries {
		if e.IsDir() {
			continue
		}
		if strings.EqualFold(filepath.Ext(e.Name()), ".md") {
			candidate := filepath.Join(dirPath, e.Name())
			if err := ensureMarkdownFile(candidate); err == nil {
				return candidate, nil
			}
		}
	}
	return "", fmt.Errorf("目录中未找到 .md 文件: %s", dirPath)
}

func ensureMarkdownFile(path string) error {
	return nil
}

func runWorkflow1(endpoint, token, workflowID, input, langMark string, timeout time.Duration) (string, error) {
	reqBody := workflowRequest{
		WorkflowID: workflowID,
		Parameters: map[string]string{
			"input": input,
			"lang":  langMark,
			"title": "",
			"description": "",
		},
	}
	payload, err := json.Marshal(reqBody)
	if err != nil {
		return "", fmt.Errorf("序列化请求失败: %w", err)
	}

	httpClient := &http.Client{Timeout: timeout}
	httpReq, err := http.NewRequest(http.MethodPost, endpoint, strings.NewReader(string(payload)))
	if err != nil {
		return "", fmt.Errorf("构建 HTTP 请求失败: %w", err)
	}
	httpReq.Header.Set("Authorization", "Bearer "+token)
	httpReq.Header.Set("Content-Type", "application/json")

	httpResp, err := httpClient.Do(httpReq)
	if err != nil {
		return "", fmt.Errorf("请求失败: %w", err)
	}
	defer httpResp.Body.Close()

	if httpResp.StatusCode < 200 || httpResp.StatusCode >= 300 {
		b, _ := io.ReadAll(httpResp.Body)
		return "", fmt.Errorf("请求返回非 2xx 状态码 %d，响应: %s", httpResp.StatusCode, string(b))
	}

	respBytes, err := io.ReadAll(httpResp.Body)
	if err != nil {
		return "", fmt.Errorf("读取响应失败: %w", err)
	}

	var resp workflowResponse
	if err := json.Unmarshal(respBytes, &resp); err != nil {
		return "", fmt.Errorf("解析响应 JSON 失败: %w", err)
	}
	if resp.Code != 0 {
		return "", fmt.Errorf("业务响应错误，code=%d, msg=%s", resp.Code, resp.Msg)
	}

	// 兼容 data 是字符串形式的 JSON 或对象形式
	var result string
	var payloadObj dataPayload

	// 如果是被引号包裹的 JSON 字符串
	var asString string
	if len(resp.Data) > 0 && resp.Data[0] == '"' {
		if err := json.Unmarshal(resp.Data, &asString); err == nil {
			// 尝试将其中的 JSON 再反序列化
			if err := json.Unmarshal([]byte(asString), &payloadObj); err == nil {
				result = payloadObj.Result
			} else {
				// 如果不是 JSON，就直接作为结果返回
				result = asString
			}
		}
	}

	if result == "" {
		// 尝试直接把 data 当作对象解析
		if err := json.Unmarshal(resp.Data, &payloadObj); err == nil && payloadObj.Result != "" {
			result = payloadObj.Result
		}
	}

	if result == "" {
		// 最后兜底：把 data 原样返回
		// 去除可能的外层引号
		_ = json.Unmarshal(resp.Data, &asString)
		if asString != "" {
			result = asString
		} else {
			result = string(resp.Data)
		}
	}

	return result, nil
}

func exitWithError(err error) {
	fmt.Fprintln(os.Stderr, err)
	os.Exit(1)
}
