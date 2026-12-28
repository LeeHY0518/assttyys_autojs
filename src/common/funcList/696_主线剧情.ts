import { IFuncOrigin, IFuncOperatorOrigin, IFuncOperator } from '@/interface/IFunc';
import { Script } from '@/system/script';

// const normal = -1; //定义常量
// const left = 0;
// const center = 1;
// const right = 2;

export class Func696 implements IFuncOrigin {
	id = 696;
	name = '主线剧情';
	desc = '自动推进主线剧情：识别剧情界面后点击对话/继续/跳过，遇到战斗时按方案后续功能处理';
	operator: IFuncOperatorOrigin[] = [
		// 动态取点见 multiFindColors.ts 的 '主线剧情_三点'（庭院式神头上三点入口）、'主线剧情_问号'（剧情界面问号）、'主线剧情_跳过'（对话跳过按钮）
		// 问号、跳过及后续挑战按钮共用 mainStoryRegion 公共扫描区域 [0, 131, 1279, 616]
		// TODO 后续步骤待补充固定取点（desc 多点比色 + oper 点击区域）：
		// 0 挑战按钮（待补充取色，使用 mainStoryRegion 公共区域动态识别）
		// 1 剧情选项/确认按钮
		// 2 剧情结束/结算界面
	];
	operatorFunc(thisScript: Script, _thisOperator: IFuncOperator[]): boolean {
		// 各识别项相互独立、无先后顺序：识别到哪个就点哪个
		const rules: { key: string; name: string; click: (point: { x: number; y: number }) => number[] }[] = [
			{
				key: '主线剧情_三点',
				name: '入口三点',
				click: (point) => [point.x, point.y, point.x + 3, point.y + 3, 1000],
			},
			{
				key: '主线剧情_剧情内三点',
				name: '剧情内三点',
				click: (point) => [point.x, point.y, point.x + 3, point.y + 3, 1000],
			},
			{
				key: '主线剧情_跳过',
				name: '跳过按钮',
				click: (point) => [point.x, point.y, point.x + 45, point.y + 22, 1000],
			},
			{
				key: '主线剧情_问号',
				name: '问号',
				click: (point) => [point.x, point.y, point.x + 3, point.y + 3, 1000],
			},
			{
				key: '主线剧情_挑战',
				name: '挑战按钮',
				click: (point) => [point.x - 25, point.y - 10, point.x + 45, point.y + 75, 1000],
			},
			{
				key: '主线剧情_弹幕',
				name: '弹幕发送页面',
				click: () => [1183, 36, 1242, 78, 1000],
			},
			{
				key: '主线剧情_式神介绍',
				name: '式神介绍页面',
				click: () => [545, 230, 1000, 500, 1000],
			},
			{
				key: '主线剧情_跳过弹窗',
				name: '跳过弹窗',
				click: () => [683, 439, 876, 484, 1000],
			},
			{
				key: '主线剧情_大眼睛',
				name: '大眼睛',
				click: (point) => [point.x - 30, point.y - 30, point.x + 30, point.y + 30, 1000],
			},
			// TODO 后续取点补充后加在这里
		];
		for (const rule of rules) {
			const point = thisScript.findMultiColor(rule.key);
			if (point) {
				thisScript.regionClick([rule.click(point)]);
				console.log(`主线剧情: 找到${rule.name}，坐标(${point.x}, ${point.y})`);
				return true;
			}
		}
		return false;
	}
}

export default new Func696();
