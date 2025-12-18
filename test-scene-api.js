require('dotenv').config();
const axios = require('axios');

// 测试场景图片生成
async function testSceneGeneration() {
    const apiKey = process.env.NANO_BANANA_API_KEY;

    if (!apiKey || apiKey === 'your-api-key-here') {
        console.log('❌ 请先设置有效的API密钥');
        return;
    }

    console.log('🚀 开始测试场景图片生成...');
    console.log('API密钥长度:', apiKey.length);

    try {
        // 第一步：创建任务
        console.log('\n📝 第一步：创建图片生成任务...');
        const createResponse = await axios.post('http://localhost:3013/api/generate-scene', {
            characters: ['人', '口', '手'],
            options: {
                theme: '家庭',
                ageGroup: '6-9',
                async: true
            }
        }, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            }
        });

        console.log('创建任务响应:', JSON.stringify(createResponse.data, null, 2));

        if (createResponse.data.success && createResponse.data.data.taskId) {
            const taskId = createResponse.data.data.taskId;
            console.log(`\n⏳ 任务创建成功，ID: ${taskId}`);

            // 第二步：查询任务状态
            console.log('\n🔍 第二步：查询任务状态...');
            setTimeout(async () => {
                try {
                    const statusResponse = await axios.get(`http://localhost:3013/api/task-status/${taskId}`, {
                        headers: {
                            'Authorization': `Bearer ${apiKey}`
                        }
                    });

                    console.log('任务状态响应:', JSON.stringify(statusResponse.data, null, 2));

                    if (statusResponse.data.success) {
                        console.log(`\n✅ 任务状态: ${statusResponse.data.status}`);
                        if (statusResponse.data.result) {
                            console.log('图片URL:', statusResponse.data.result.resultUrls?.[0]);
                        }
                    }
                } catch (error) {
                    console.error('查询状态失败:', error.message);
                }
            }, 5000); // 5秒后查询
        }
    } catch (error) {
        console.error('测试失败:', error.message);
        if (error.response) {
            console.error('响应状态:', error.response.status);
            console.error('响应数据:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

// 执行测试
testSceneGeneration();