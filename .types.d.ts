interface CSSContext {
  type: string;
  indent: string;
  prev: CSSContext;
}
interface CSSState {
  context: CSSContext;
  space: boolean;
  state: string;
  stateArg: any;
  tokenize?: Function;
}
