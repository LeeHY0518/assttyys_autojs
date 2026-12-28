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
		// 动态取点见 multiFindColors.ts 的 '主线剧情_三点'（庭院式神头上三点入口）、'主线剧情_问号'（剧情界面问号）
		// TODO 后续步骤待补充固定取点（desc 多点比色 + oper 点击区域）：
		// 0 剧情对话界面（点击对话继续）
		// 1 剧情跳过/快进按钮
		// 2 剧情选项/确认按钮
		// 3 剧情结束/结算界面
	];
	operatorFunc(thisScript: Script, _thisOperator: IFuncOperator[]): boolean {
		// 1. 庭院寻找主线剧情入口：式神头上的三点，位置随式神不同，区域内动态找色
		let point = thisScript.findMultiColor('主线剧情_三点');
		if (point) {
			thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
			console.log(`主线剧情: 找到入口三点，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 2. 主线剧情界面：动态寻找问号按钮并点击
		point = thisScript.findMultiColor('主线剧情_问号');
		if (point) {
			thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
			console.log(`主线剧情: 找到问号，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// TODO 后续步骤：
		// 3. 剧情对话/跳过/继续等
		// 4. 遇到战斗/剧情结束时的处理
		return false;
	}
}

export default new Func696();
