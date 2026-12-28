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
		// TODO 待补充主线剧情取点（desc 多点比色 + oper 点击区域）：
		// 0 剧情对话界面（点击对话继续）
		// 1 剧情跳过/快进按钮
		// 2 剧情选项/确认按钮
		// 3 剧情结束/结算界面
	];
	operatorFunc(_thisScript: Script, _thisOperator: IFuncOperator[]): boolean {
		// TODO 主线剧情流程：
		// 1. 判断是否处于主线剧情界面
		// 2. 点击对话/继续推进剧情
		// 3. 遇到选项/跳过时按配置处理
		// 4. 剧情结束后交给方案后续功能
		return false;
	}
}

export default new Func696();
