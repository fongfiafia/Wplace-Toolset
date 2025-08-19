package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"io/ioutil"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"
)

type workflowRequest1 struct {
	WorkflowID string            `json:"workflow_id"`
	Parameters map[string]string `json:"parameters"`
}

type workflowResponse1 struct {
	Code int             `json:"code"`
	Data json.RawMessage `json:"data"`
	Msg  string          `json:"msg"`
}

type dataPayload1 struct {
	Result string `json:"result"`
	Title string	`json:"title"`
	Des string `json:"description"`
}

var title = "The 6 Best Wplace Live Tools You Should Try"
var description = "Discover the 6 best wplace tools to enhance your pixel art experience on wplace.live."
var slug = "wplace-tools-best-six"
var coverURL = ""
var special = "" // 特殊的翻译要求

// 语言信息结构体
type langInfo struct {
	code     string
	name     string
	langMark string // 传给API的语言标识
}

// 支持的语言列表，对应项目中的locales
var supportedLanguages = []langInfo{
	// {"en", "English", "英文"},
	// {"zh", "中文", "中文"},
	{"pt", "Português", "葡萄牙文"},
	{"de", "Deutsch", "德文"},
	{"es", "Español", "西班牙文"},
	{"fr", "Français", "法文"},
	{"uk", "Українська", "乌克兰文"},
	{"vi", "Tiếng Việt", "越南文"},
	{"pl", "Polski", "波兰文"},
	{"ja", "日本語", "日文"},
	{"nl", "Nederlands", "荷兰文"},
	{"ru", "Русский", "俄文"},
	{"tr", "Türkçe", "土耳其文"},
}

func main() {
	// 读取 en.md 文件
	filePath := filepath.Join("/Users/mac/git/ai-wplacewiki-template-main/side-project/tem", "en.md")
	
	// 检查文件是否存在
	if _, err := os.Stat(filePath); os.IsNotExist(err) {
		log.Fatalf("文件不存在: %s", filePath)
	}
	
	// 读取文件内容
	content, err := ioutil.ReadFile(filePath)
	if err != nil {
		log.Fatalf("读取文件失败: %v", err)
	}
	
	fmt.Printf("成功读取文件: %s\n", filePath)
	fmt.Printf("文件大小: %d 字节\n", len(content))
	
	// API配置
	tokenFlag := ""
	workflowIDFlag := "7536783837000597542"
	endpointFlag := "https://api.coze.cn/v1/workflow/run"
	timeoutFlag := 10 * time.Minute
	
	// 并发处理所有语言
	fmt.Printf("\n=== 开始并发处理 %d 种语言 ===\n", len(supportedLanguages))
	
	// 创建结果通道
	resultChan := make(chan struct {
		lang     string
		success  bool
		message  string
	}, len(supportedLanguages))
	
	// 限制并发数量，避免API限流
	semaphore := make(chan struct{}, 5) // 最多3个并发请求
	
	// 启动goroutines处理每种语言
	for _, lang := range supportedLanguages {
		go func(l langInfo) {
			// 获取信号量
			semaphore <- struct{}{}
			defer func() { <-semaphore }()
			
			fmt.Printf("开始处理语言: %s (%s)\n", l.name, l.code)
			
			var result, resultTitle, resultDes string
			var err error
			
			// 英文特殊处理：直接使用原始内容，不调用API翻译
			if l.code == "en" {
				fmt.Printf("语言 %s: 英文特殊处理，使用原始内容\n", l.code)
				result = string(content)
				resultTitle = title
				resultDes = description
			} else {
				// 其他语言：发起API请求进行翻译
				result, resultTitle, resultDes, err = runWorkflow(endpointFlag, tokenFlag, workflowIDFlag, string(content), l.langMark, title, description, timeoutFlag)
				if err != nil {
					resultChan <- struct {
						lang     string
						success  bool
						message  string
					}{l.code, false, fmt.Sprintf("API请求失败: %v", err)}
					return
				}
				
				fmt.Printf("语言 %s API请求成功\n", l.code)
				
				// 如果API返回的title为空，使用原始title
				if resultTitle == "" {
					resultTitle = title
					fmt.Printf("语言 %s: API返回的title为空，使用原始title\n", l.code)
				}
				
				// 如果API返回的description为空，使用原始description
				if resultDes == "" {
					resultDes = description
					fmt.Printf("语言 %s: API返回的description为空，使用原始description\n", l.code)
				}
			}
		
			// 向管理后台添加文章
			err = addPost(resultTitle, resultDes, result, l.code, slug)
			if err != nil {
				resultChan <- struct {
					lang     string
					success  bool
					message  string
				}{l.code, false, fmt.Sprintf("添加文章失败: %v", err)}
				return
			}
			
			resultChan <- struct {
				lang     string
				success  bool
				message  string
			}{l.code, true, "文章添加成功"}
		}(lang)
	}
	
	// 收集所有结果
	successCount := 0
	failCount := 0
	
	for i := 0; i < len(supportedLanguages); i++ {
		result := <-resultChan
		if result.success {
			fmt.Printf("✅ 语言 %s: %s\n", result.lang, result.message)
			successCount++
		} else {
			fmt.Printf("❌ 语言 %s: %s\n", result.lang, result.message)
			failCount++
		}
	}
	
	fmt.Printf("\n=== 并发处理完成 ===\n")
	fmt.Printf("成功: %d 种语言\n", successCount)
	fmt.Printf("失败: %d 种语言\n", failCount)
	
	fmt.Println("\n=== 所有语言处理完成！ ===")
}

// generateSlug 为不同语言生成对应的slug
func generateSlug(langCode string) string {
	baseSlug := "wplace-live-down"
	if langCode == "en" {
		return baseSlug
	}
	return baseSlug + "-" + langCode
}

func runWorkflow(endpoint, token, workflowID, input, langMark ,title, description string, timeout time.Duration) (string,string,string, error) {
	reqBody := workflowRequest1{
		WorkflowID: workflowID,
		Parameters: map[string]string{
			"input": input,
			"lang":  langMark,
			"title": title,
			"description": description,
			"special": special,
		},
	}
	payload, err := json.Marshal(reqBody)
	if err != nil {
		return "", "", "", fmt.Errorf("序列化请求失败: %w", err)
	}

	httpClient := &http.Client{Timeout: timeout}
	httpReq, err := http.NewRequest(http.MethodPost, endpoint, strings.NewReader(string(payload)))
	if err != nil {
		return "", "", "", fmt.Errorf("构建 HTTP 请求失败: %w", err)
	}
	httpReq.Header.Set("Authorization", "Bearer "+token)
	httpReq.Header.Set("Content-Type", "application/json")
	
	fmt.Println("send coze api")
	httpResp, err := httpClient.Do(httpReq)
	if err != nil {
		return "", "", "", fmt.Errorf("请求失败: %w", err)
	}
	defer httpResp.Body.Close()

	if httpResp.StatusCode < 200 || httpResp.StatusCode >= 300 {
		b, _ := io.ReadAll(httpResp.Body)
		return "", "", "", fmt.Errorf("请求返回非 2xx 状态码 %d，响应: %s", httpResp.StatusCode, string(b))
	}

	respBytes, err := io.ReadAll(httpResp.Body)
	if err != nil {
		return "", "", "", fmt.Errorf("读取响应失败: %w", err)
	}

	var resp workflowResponse1
	if err := json.Unmarshal(respBytes, &resp); err != nil {
		return "", "", "", fmt.Errorf("解析响应 JSON 失败: %w", err)
	}
	if resp.Code != 0 {
		return "", "", "", fmt.Errorf("业务响应错误，code=%d, msg=%s", resp.Code, resp.Msg)
	}

	// 兼容 data 是字符串形式的 JSON 或对象形式
	var result string

	var payloadObj dataPayload1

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

	retTitle := payloadObj.Title
	retDes := payloadObj.Des



	return result,retTitle, retDes, nil
}

func addPost(title, description, content, lang, slug string) error {
	fmt.Printf("title, slug, locale: '%s', '%s', '%s'\n", title, slug, lang)
	fmt.Printf("description: '%s'\n", description)
	fmt.Printf("content length: %d\n", len(content))
	
	// 检查必要字段
	if title == "" {
		return fmt.Errorf("title不能为空")
	}
	if content == "" {
		return fmt.Errorf("content不能为空")
	}
	
	// 创建JSON请求体
	postData := map[string]interface{}{
		"title":             title,
		"slug":              slug,
		"locale":            lang,
		"status":            "online",
		"description":       description,
		"cover_url":        coverURL,
		"author_name":       "wplace.wiki",
		"author_avatar_url": "https://x.com/fiafia85217/photo",
		"content":           content,
	}
	
	jsonData, err := json.Marshal(postData)
	if err != nil {
		return fmt.Errorf("序列化JSON失败: %w", err)
	}
	
	// 创建HTTP请求 - 使用新的API路由
	fmt.Println("add post start")
	req, err := http.NewRequest("POST", "http://localhost:3000/api/posts/add", bytes.NewBuffer(jsonData))
	if err != nil {
		return fmt.Errorf("创建请求失败: %w", err)
	}
	
	// 设置请求头
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	
	// 发送请求
	client := &http.Client{Timeout: 30 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return fmt.Errorf("发送请求失败: %w", err)
	}
	defer resp.Body.Close()
	
	// 读取响应
	respBody, err := io.ReadAll(resp.Body)
	if err != nil {
		return fmt.Errorf("读取响应失败: %w", err)
	}
	
	fmt.Printf("响应状态: %s\n", resp.Status)
	fmt.Printf("响应内容: %s\n", string(respBody))
	
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return fmt.Errorf("请求失败，状态码: %d", resp.StatusCode)
	}
	
	return nil
}