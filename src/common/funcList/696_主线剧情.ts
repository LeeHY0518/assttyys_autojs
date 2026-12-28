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
		// 1. 庭院寻找主线剧情入口：式神头上的三点，位置随式神不同，区域内动态找色
		let point = thisScript.findMultiColor('主线剧情_三点');
		if (point) {
			thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
			console.log(`主线剧情: 找到入口三点，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 2. 对话中识别到「跳过」按钮，直接点击跳过（优先于问号，避免对话中重复点问号）
		point = thisScript.findMultiColor('主线剧情_跳过');
		if (point) {
			thisScript.regionClick([[point.x, point.y, point.x + 45, point.y + 22, 1000]]);
			console.log(`主线剧情: 找到跳过按钮，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 3. 主线剧情界面：动态寻找问号按钮并点击
		point = thisScript.findMultiColor('主线剧情_问号');
		if (point) {
			thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
			console.log(`主线剧情: 找到问号，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// TODO 后续步骤：
		// 4. 挑战按钮（取色待补充，使用公共扫描区域动态识别）
		// 5. 遇到战斗/剧情结束时的处理
		return false;
	}
}

export default new Func696();
