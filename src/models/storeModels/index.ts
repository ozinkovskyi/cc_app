import { IConversationState } from './IConveration'
import { ISettingsState } from './ISettings'
import { IMessageState } from './IMessage'
import { IProfileState } from './IProfile'
import { ISearchState } from './ISearch'
import { IModalState } from './IModal'
import { IUserState } from './IUser'
import { IPassState } from './IPass'

export interface IGlobalState {
   conversation: IConversationState
   modal: IModalState
   message: IMessageState
   user: IUserState
   search: ISearchState
   settings: ISettingsState
   profile: IProfileState
   password: IPassState
}
